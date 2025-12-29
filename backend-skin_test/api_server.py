from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import uuid
from werkzeug.utils import secure_filename
from src.model.ai_model import AIModel
from src.model.ensemble_model import EnsembleModel
from src.database.db_manager import DatabaseManager
from src.utils.logger import setup_logger
import copy
import json

app = Flask(__name__)
CORS(app)  # Cho phép frontend truy cập

# Cấu hình
UPLOAD_FOLDER = 'images/upload'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'bmp'}
MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB max

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = MAX_CONTENT_LENGTH

# Khởi tạo các components
logger = setup_logger()

# Khởi tạo Ensemble Model (sẽ load tất cả 4 models bên trong)
print("🚀 Đang khởi tạo Ensemble Model với 4 AI models...")

try:
    ensemble_model = EnsembleModel()
    logger.info("✅ Ensemble Model initialized successfully")
    print("✅ Ensemble Model sẵn sàng với tất cả models!")
except Exception as e:
    logger.error(f"❌ Error initializing Ensemble Model: {e}")
    print(f"❌ Ensemble Model failed: {e}")
    ensemble_model = None

db_manager = None
try:
    db_manager = DatabaseManager()
    logger.info("✅ Database connected successfully")
except Exception as e:
    logger.warning(f"⚠️  Cannot connect to database: {e}")
    logger.warning("Server will run without database functionality")

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def clean_result_for_json(result):
    """Làm sạch kết quả để tránh circular reference khi serialize JSON"""
    if isinstance(result, dict):
        cleaned = {}
        for key, value in result.items():
            # Bỏ qua các thuộc tính không thể serialize
            if key in ['model', 'transform', 'device', 'classes']:
                continue
            if isinstance(value, (dict, list)):
                cleaned[key] = clean_result_for_json(value)
            else:
                try:
                    # Kiểm tra xem có thể serialize được không
                    json.dumps(value)
                    cleaned[key] = value
                except (TypeError, ValueError):
                    cleaned[key] = str(value)
        return cleaned
    elif isinstance(result, list):
        return [clean_result_for_json(item) for item in result]
    else:
        try:
            json.dumps(result)
            return result
        except (TypeError, ValueError):
            return str(result)

@app.route('/api/health', methods=['GET'])
def health_check():
    """Kiểm tra trạng thái server và ensemble model"""
    try:
        ensemble_status = ensemble_model is not None
        
        if ensemble_model:
            ensemble_info = ensemble_model.get_ensemble_info()
            active_models = ensemble_info['total_models']
            model_status = {model: True for model in ensemble_info['available_models']}
        else:
            active_models = 0
            model_status = {}
        
        return jsonify({
            'status': 'healthy' if ensemble_status else 'limited',
            'timestamp': '2024-08-18T00:00:00.000Z',
            'ensemble': {
                'active': ensemble_status,
                'total_models': active_models,
                'available_models': list(model_status.keys()) if model_status else [],
                'voting_system': 'Smart Voting with Confidence Weighting'
            },
            'database': db_manager is not None,
            'version': '2.0.0 - Ensemble'
        })
    except Exception as e:
        logger.error(f"Health check error: {e}")
        return jsonify({'status': 'unhealthy', 'error': str(e)}), 500

@app.route('/api/models', methods=['GET'])
def get_models_info():
    """Lấy thông tin chi tiết về ensemble model system"""
    try:
        if not ensemble_model:
            return jsonify({
                'success': False,
                'error': 'Ensemble model not available',
                'models': {}
            })
        
        ensemble_info = ensemble_model.get_ensemble_info()
        
        # Thông tin chi tiết về từng model trong ensemble
        model_details = {
            'vit': {
                'name': 'Vision Transformer (ViT)',
                'file': 'last_vit_small.pth',
                'input_size': '384x384',
                'architecture': 'Transformer-based',
                'description': 'Model ViT gốc với hiệu năng ổn định',
                'weight': ensemble_info['model_weights'].get('vit', 1.0)
            },
            'efficientnet': {
                'name': 'EfficientNet-B4',
                'file': 'last_effnetb4.pth',
                'input_size': '380x380',
                'architecture': 'CNN-based',
                'description': 'Model EfficientNet gốc với độ chính xác cao',
                'weight': ensemble_info['model_weights'].get('efficientnet', 1.0)
            },
            'vit_new': {
                'name': 'Vision Transformer (ViT) V2',
                'file': 'best_vit_small_384_marcoF1(2).pth',
                'input_size': '384x384',
                'architecture': 'Transformer-based (V2)',
                'description': 'Model ViT phiên bản cải tiến mới với marco F1',
                'weight': ensemble_info['model_weights'].get('vit_new', 1.2)
            },
            'efficientnet_new': {
                'name': 'EfficientNet-B4 Main',
                'file': 'last_effnetb4_main.pth',
                'input_size': '380x380',
                'architecture': 'CNN-based (Main)',
                'description': 'Model EfficientNet phiên bản main mới nhất',
                'weight': ensemble_info['model_weights'].get('efficientnet_new', 1.1)
            }
        }
        
        # Chỉ trả về các models có trong ensemble
        active_models = {}
        for model_type in ensemble_info['available_models']:
            if model_type in model_details:
                active_models[model_type] = {**model_details[model_type], 'status': 'active'}
        
        return jsonify({
            'success': True,
            'ensemble_info': {
                'type': ensemble_info['ensemble_type'],
                'voting_strategy': ensemble_info['voting_strategy'],
                'total_models': ensemble_info['total_models'],
                'model_weights': ensemble_info['model_weights']
            },
            'models': active_models,
            'total_models': len(active_models),
            'timestamp': '2024-08-18T00:00:00.000Z'
        })
        
    except Exception as e:
        logger.error(f"Error getting models info: {e}")
        return jsonify({'error': f'Lỗi server: {str(e)}'}), 500

@app.route('/api/diagnose', methods=['POST'])
def diagnose_with_ensemble():
    """API chẩn đoán ảnh bệnh da sử dụng Ensemble của 4 models với smart voting"""
    try:
        # Kiểm tra ensemble model
        if not ensemble_model:
            return jsonify({
                'success': False,
                'error': 'Ensemble model not available'
            }), 503

        # Kiểm tra file upload
        if 'image' not in request.files:
            return jsonify({'success': False, 'error': 'Không có file ảnh'}), 400
        
        file = request.files['image']
        if file.filename == '':
            return jsonify({'success': False, 'error': 'Không có file được chọn'}), 400
        
        if not allowed_file(file.filename):
            return jsonify({
                'success': False,
                'error': 'Định dạng file không được hỗ trợ. Vui lòng upload ảnh PNG, JPG, JPEG, GIF hoặc BMP.'
            }), 400

        # Lưu file
        if not os.path.exists(app.config['UPLOAD_FOLDER']):
            os.makedirs(app.config['UPLOAD_FOLDER'])
        
        filename = secure_filename(file.filename)
        unique_filename = f"{uuid.uuid4()}_{filename}"
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], unique_filename)
        file.save(filepath)
        
        logger.info(f"🖼️  File uploaded: {unique_filename}")
        print(f"🖼️  File uploaded: {unique_filename}")

        # Chạy ensemble prediction
        logger.info("🔄 Starting ensemble prediction...")
        print("🔄 Starting ensemble prediction with 4 models...")
        
        result = ensemble_model.predict_ensemble(filepath)
        
        if 'error' in result:
            logger.error(f"Ensemble prediction error: {result['error']}")
            return jsonify({'success': False, 'error': result['error']}), 500
        
        # Làm sạch kết quả cho JSON
        clean_result = clean_result_for_json(result)
        
        logger.info(f"✅ Ensemble prediction completed: {result['diagnosis']} ({result['confidence']}%)")
        print(f"✅ Ensemble prediction: {result['diagnosis']} ({result['confidence']}%) - {result['voting_method']}")
        
        # Lưu vào database nếu có
        if db_manager:
            try:
                db_manager.save_diagnosis_result(
                    image_path=filepath,
                    diagnosis=result['diagnosis'],
                    confidence=result['confidence'],
                    model_used=result['model_used'],
                    details=result.get('details', ''),
                    voting_method=result.get('voting_method', ''),
                    consensus_level=result.get('consensus_level', ''),
                    individual_predictions=json.dumps(result.get('individual_predictions', {}))
                )
                logger.info("💾 Result saved to database")
            except Exception as db_error:
                logger.warning(f"⚠️  Database save failed: {db_error}")

        return jsonify({
            'success': True,
            'result': clean_result,
            'message': 'Chẩn đoán thành công với Ensemble AI',
            'timestamp': '2024-08-18T00:00:00.000Z'
        })

    except Exception as e:
        logger.error(f"Ensemble diagnosis error: {e}")
        return jsonify({
            'success': False,
            'error': f'Lỗi server: {str(e)}'
        }), 500

@app.route('/api/diagnose/model', methods=['POST'])
def diagnose_with_specific_model():
    """API chẩn đoán ảnh bệnh da với model được chọn cụ thể (DEPRECATED - chỉ để backward compatibility)"""
    try:
        # Thay vì sử dụng model riêng lẻ, giờ sẽ redirect sang ensemble
        return jsonify({
            'success': False,
            'error': 'API này đã deprecated. Vui lòng sử dụng /api/diagnose với ensemble AI system',
            'redirect': '/api/diagnose',
            'message': 'Hệ thống đã chuyển sang sử dụng Ensemble AI với 4 models và smart voting'
        }), 410  # 410 Gone - API deprecated
        
        # Kiểm tra file
        if 'image' not in request.files:
            return jsonify({'error': 'Không có file ảnh được gửi'}), 400
        
        file = request.files['image']
        if file.filename == '':
            return jsonify({'error': 'Không có file được chọn'}), 400
        
        if not allowed_file(file.filename):
            return jsonify({'error': 'Định dạng file không được hỗ trợ'}), 400
        
        # Lưu file
        filename = secure_filename(file.filename)
        unique_filename = f"{uuid.uuid4()}_{filename}"
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], unique_filename)
        
        os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
        file.save(filepath)
        
        logger.info(f"File saved: {filepath}")
        logger.info(f"Using model: {model_type}")
        
        # Chạy model được chọn
        try:
            selected_model = models[model_type]
            result = selected_model.predict(filepath)
            
            if 'error' in result:
                return jsonify({'error': result['error']}), 500
            
            # Làm sạch kết quả để tránh circular reference
            clean_result = clean_result_for_json(result)
            
            logger.info(f"✅ Model {model_type} thành công: {clean_result['diagnosis']} - {clean_result['confidence']}%")
            
            # Lưu vào database (nếu có user_id)
            user_id = request.form.get('user_id')
            if user_id and db_manager:
                try:
                    db_manager.save_diagnosis(
                        user_id=user_id,
                        image_path=filepath,
                        diagnosis=clean_result['diagnosis'],
                        confidence=clean_result['confidence']
                    )
                    logger.info(f"Diagnosis saved to database for user {user_id}")
                except Exception as e:
                    logger.error(f"Error saving to database: {e}")
            
            # Trả về kết quả
            return jsonify({
                'success': True,
                'result': clean_result,
                'image_path': filepath,
                'timestamp': '2024-08-18T00:00:00.000Z',
                'model_used': clean_result.get('model_used', 'Unknown'),
                'model_type': model_type,
                'selected_by_user': True
            })
            
        except Exception as e:
            logger.error(f"❌ Exception với model {model_type}: {e}")
            return jsonify({'error': f'Lỗi khi chạy model {model_type}: {str(e)}'}), 500
        
    except Exception as e:
        logger.error(f"Error in diagnose_with_specific_model: {e}")
        return jsonify({'error': f'Lỗi server: {str(e)}'}), 500
    """Kiểm tra và validate file ảnh"""
    if not file:
        return False, "Không có file được gửi"
    
    if file.filename == '':
        return False, "Không có tên file"
    
    if not allowed_file(file.filename):
        return False, f"Định dạng file không được hỗ trợ. Chỉ chấp nhận: {', '.join(ALLOWED_EXTENSIONS)}"
    
    # Kiểm tra kích thước file
    file.seek(0, 2)  # Di chuyển đến cuối file
    file_size = file.tell()
    file.seek(0)  # Quay về đầu file
    
    if file_size > MAX_CONTENT_LENGTH:
        return False, f"File quá lớn. Kích thước tối đa: {MAX_CONTENT_LENGTH / (1024 * 1024)}MB"
    
    return True, "File hợp lệ"

@app.route('/api/diagnose', methods=['POST'])
def diagnose_image():
    """API chẩn đoán ảnh bệnh da - tự động chọn model tốt nhất"""
    try:
        # Kiểm tra file
        if 'image' not in request.files:
            return jsonify({'error': 'Không có file ảnh được gửi'}), 400
        
        file = request.files['image']
        if file.filename == '':
            return jsonify({'error': 'Không có file được chọn'}), 400
        
        if not allowed_file(file.filename):
            return jsonify({'error': 'Định dạng file không được hỗ trợ'}), 400
        
        # Lưu file
        filename = secure_filename(file.filename)
        unique_filename = f"{uuid.uuid4()}_{filename}"
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], unique_filename)
        
        os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
        file.save(filepath)
        
        logger.info(f"File saved: {filepath}")
        
        # Chạy cả 3 models và làm sạch kết quả
        all_results = {}
        
        # Model 1: ViT
        if vit_model:
            try:
                logger.info("🧠 Đang chạy ViT model...")
                vit_result = vit_model.predict(filepath)
                if 'error' not in vit_result:
                    # Làm sạch kết quả để tránh circular reference
                    clean_vit_result = clean_result_for_json(vit_result)
                    clean_vit_result.update({
                        'model_used': 'Vision Transformer (ViT)',
                        'model_file': 'best_vit_small_384_marcoF1.pth',
                        'model_type': 'vit'
                    })
                    all_results['vit'] = clean_vit_result
                    logger.info(f"✅ ViT model thành công: {clean_vit_result['diagnosis']} - {clean_vit_result['confidence']}%")
                else:
                    logger.error(f"❌ ViT model lỗi: {vit_result['error']}")
            except Exception as e:
                logger.error(f"❌ Exception với ViT model: {e}")
        else:
            logger.warning("⚠️ ViT model không khả dụng")
        
        # Model 2: EfficientNet
        if efficientnet_model:
            try:
                logger.info("🧠 Đang chạy EfficientNet model...")
                eff_result = efficientnet_model.predict(filepath)
                if 'error' not in eff_result:
                    # Làm sạch kết quả để tránh circular reference
                    clean_eff_result = clean_result_for_json(eff_result)
                    clean_eff_result.update({
                        'model_used': 'EfficientNet-B4',
                        'model_file': 'best_effnetb4_balanced.pth',
                        'model_type': 'efficientnet'
                    })
                    all_results['efficientnet'] = clean_eff_result
                    logger.info(f"✅ EfficientNet model thành công: {clean_eff_result['diagnosis']} - {clean_eff_result['confidence']}%")
                else:
                    logger.error(f"❌ EfficientNet model lỗi: {eff_result['error']}")
            except Exception as e:
                logger.error(f"❌ Exception với EfficientNet model: {e}")
        else:
            logger.warning("⚠️ EfficientNet model không khả dụng")
        
        # Model 3: EfficientNet V2
        if efficientnet_v2_model:
            try:
                logger.info("🧠 Đang chạy EfficientNet V2 model...")
                eff_v2_result = efficientnet_v2_model.predict(filepath)
                if 'error' not in eff_v2_result:
                    # Làm sạch kết quả để tránh circular reference
                    clean_eff_v2_result = clean_result_for_json(eff_v2_result)
                    clean_eff_v2_result.update({
                        'model_used': 'EfficientNet-B4 V2',
                        'model_file': 'best_effnetb4_v2.pth',
                        'model_type': 'efficientnet_v2'
                    })
                    all_results['efficientnet_v2'] = clean_eff_v2_result
                    logger.info(f"✅ EfficientNet V2 model thành công: {clean_eff_v2_result['diagnosis']} - {clean_eff_v2_result['confidence']}%")
                else:
                    logger.error(f"❌ EfficientNet V2 model lỗi: {eff_v2_result['error']}")
            except Exception as e:
                logger.error(f"❌ Exception với EfficientNet V2 model: {e}")
        else:
            logger.warning("⚠️ EfficientNet V2 model không khả dụng")
        
        logger.info(f" Tổng kết: {len(all_results)}/3 models hoạt động thành công")
        
        if not all_results:
            return jsonify({'error': 'Không có model nào khả dụng'}), 500
        
        # Tìm model có độ chắc chắn cao nhất
        best_model = max(all_results.items(), key=lambda x: x[1]['confidence'])
        best_model_name = best_model[0]
        best_result = best_model[1]
        
        logger.info(f"🏆 Model tốt nhất: {best_model_name} với độ chắc chắn {best_result['confidence']}%")
        
        # Tạo response cuối cùng - đảm bảo không có circular reference
        final_result = {
            'diagnosis': best_result['diagnosis'],
            'confidence': best_result['confidence'],
            'is_malignant': best_result['is_malignant'],
            'details': best_result['details'],
            'model_used': best_result['model_used'],
            'model_type': best_model_name,
            'best_model_name': best_model_name
        }
        
        # Lưu vào database (nếu có user_id)
        user_id = request.form.get('user_id')
        if user_id and db_manager:
            try:
                db_manager.save_diagnosis(
                    user_id=user_id,
                    image_path=filepath,
                    diagnosis=final_result['diagnosis'],
                    confidence=final_result['confidence']
                )
                logger.info(f"Diagnosis saved to database for user {user_id}")
            except Exception as e:
                logger.error(f"Error saving to database: {e}")
        
        # Trả về kết quả - đảm bảo format nhất quán
        return jsonify({
            'success': True,
            'result': final_result,
            'image_path': filepath,
            'timestamp': '2024-08-18T00:00:00.000Z',
            'model_used': final_result.get('model_used', 'Unknown'),
            'model_type': best_model_name,
            'all_models': all_results,  # Kết quả từ tất cả models để so sánh
            'total_models': len(all_results),
            'best_model_confidence': best_result['confidence']
        })
        
    except Exception as e:
        logger.error(f"Error in diagnose_image: {e}")
        return jsonify({'error': f'Lỗi server: {str(e)}'}), 500

@app.route('/api/diagnose/compare', methods=['POST'])
def compare_models():
    """API so sánh kết quả từ cả 2 models"""
    try:
        # Kiểm tra file
        if 'image' not in request.files:
            return jsonify({'error': 'Không có file ảnh được gửi'}), 400
        
        file = request.files['image']
        if file.filename == '':
            return jsonify({'error': 'Không có file được chọn'}), 400
        
        if not allowed_file(file.filename):
            return jsonify({'error': 'Định dạng file không được hỗ trợ'}), 400
        
        # Lưu file
        filename = secure_filename(file.filename)
        unique_filename = f"{uuid.uuid4()}_{filename}"
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], unique_filename)
        
        os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
        file.save(filepath)
        
        results = {}
        
        # Chẩn đoán bằng ViT
        if vit_model:
            try:
                vit_result = vit_model.predict(filepath)
                if 'error' not in vit_result:
                    vit_result['model_used'] = 'Vision Transformer (ViT)'
                    vit_result['model_file'] = 'best_vit_small_384_marcoF1.pth'
                    vit_result['model_type'] = 'vit'
                    results['vit'] = vit_result
            except Exception as e:
                logger.error(f"Error with ViT model: {e}")
                results['vit'] = {'error': str(e)}
        
        # Chẩn đoán bằng EfficientNet
        if efficientnet_model:
            try:
                eff_result = efficientnet_model.predict(filepath)
                if 'error' not in eff_result:
                    eff_result['model_used'] = 'EfficientNet-B4'
                    eff_result['model_file'] = 'best_effnetb4_balanced.pth'
                    eff_result['model_type'] = 'efficientnet'
                    results['efficientnet'] = eff_result
            except Exception as e:
                logger.error(f"Error with EfficientNet model: {e}")
                results['efficientnet'] = {'error': str(e)}
        
        if not results:
            return jsonify({'error': 'Không có model nào khả dụng'}), 500
        
        return jsonify({
            'success': True,
            'results': results,
            'image_path': filepath,
            'timestamp': '2024-08-18T00:00:00.000Z'
        })
        
    except Exception as e:
        logger.error(f"Error in compare_models: {e}")
        return jsonify({'error': f'Lỗi server: {str(e)}'}), 500

@app.route('/api/history/<int:user_id>', methods=['GET'])
def get_user_history(user_id):
    """Lấy lịch sử chẩn đoán của user"""
    try:
        if not db_manager:
            return jsonify({'error': 'Database không khả dụng'}), 500
        
        # Lấy lịch sử chẩn đoán
        success, history = db_manager.get_user_diagnoses(user_id)
        
        if success:
            return jsonify({
                'success': True,
                'history': history,
                'total': len(history)
            })
        else:
            return jsonify({'error': history}), 400
            
    except Exception as e:
        logger.error(f"Error in get_user_history: {e}")
        return jsonify({'error': f'Lỗi server: {str(e)}'}), 500

@app.route('/api/history/<int:user_id>/<int:diagnosis_id>', methods=['GET'])
def get_diagnosis_detail(user_id, diagnosis_id):
    """Lấy chi tiết một chẩn đoán cụ thể"""
    try:
        if not db_manager:
            return jsonify({'error': 'Database không khả dụng'}), 500
        
        # Lấy chi tiết chẩn đoán
        success, diagnosis = db_manager.get_diagnosis_detail(user_id, diagnosis_id)
        
        if success:
            return jsonify({
                'success': True,
                'diagnosis': diagnosis
            })
        else:
            return jsonify({'error': diagnosis}), 400
            
    except Exception as e:
        logger.error(f"Error in get_diagnosis_detail: {e}")
        return jsonify({'error': f'Lỗi server: {str(e)}'}), 500

@app.route('/api/upload', methods=['POST'])
def upload_image():
    """API chỉ upload ảnh (không chẩn đoán)"""
    try:
        if 'image' not in request.files:
            return jsonify({'error': 'Không có file ảnh được gửi'}), 400
        
        file = request.files['image']
        if file.filename == '':
            return jsonify({'error': 'Không có file được chọn'}), 400
        
        if not allowed_file(file.filename):
            return jsonify({'error': 'Định dạng file không được hỗ trợ'}), 400
        
        # Lưu file
        filename = secure_filename(file.filename)
        unique_filename = f"{uuid.uuid4()}_{filename}"
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], unique_filename)
        
        os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
        file.save(filepath)
        
        return jsonify({
            'success': True,
            'image_path': filepath,
            'filename': unique_filename
        })
        
    except Exception as e:
        logger.error(f"Error in upload_image: {e}")
        return jsonify({'error': f'Lỗi server: {str(e)}'}), 500

@app.route('/api/auth/register', methods=['POST'])
def register_user():
    """Đăng ký user mới"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'Không có dữ liệu được gửi'}), 400
        
        username = data.get('username')
        email = data.get('email')
        password = data.get('password')
        
        # Validate input
        if not all([username, email, password]):
            return jsonify({'error': 'Thiếu thông tin bắt buộc'}), 400
        
        if len(password) < 6:
            return jsonify({'error': 'Password phải có ít nhất 6 ký tự'}), 400
        
        # Tạo user
        success, result = db_manager.create_user(username, email, password)
        
        if success:
            return jsonify({
                'success': True,
                'message': 'Đăng ký thành công',
                'user': result
            })
        else:
            return jsonify({'error': result}), 400
            
    except Exception as e:
        logger.error(f"Error in register_user: {e}")
        return jsonify({'error': f'Lỗi server: {str(e)}'}), 500

@app.route('/api/auth/login', methods=['POST'])
def login_user():
    """Đăng nhập user"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'Không có dữ liệu được gửi'}), 400
        
        username = data.get('username')
        password = data.get('password')
        
        if not all([username, password]):
            return jsonify({'error': 'Thiếu username hoặc password'}), 400
        
        # Xác thực user
        success, result = db_manager.authenticate_user(username, password)
        
        if success:
            return jsonify({
                'success': True,
                'message': 'Đăng nhập thành công',
                'user': result
            })
        else:
            return jsonify({'error': result}), 401
            
    except Exception as e:
        logger.error(f"Error in login_user: {e}")
        return jsonify({'error': f'Lỗi server: {str(e)}'}), 500

if __name__ == '__main__':
    # Tạo thư mục upload nếu chưa có
    os.makedirs(UPLOAD_FOLDER, exist_ok=True)
    
    print("🚀 Khởi động Skin Disease AI API Server...")
    print(f"📁 Upload folder: {os.path.abspath(UPLOAD_FOLDER)}")
    print("🌐 Server sẽ chạy tại: http://localhost:8000")
    print("🧠 Ensemble Models available:")
    model_names = {
        'vit': 'Vision Transformer (ViT)',
        'efficientnet': 'EfficientNet-B4',
        'vit_new': 'Vision Transformer (ViT) V2',
        'efficientnet_new': 'EfficientNet-B4 Main'
    }
    
    if ensemble_model and hasattr(ensemble_model, 'models'):
        for model_type in ensemble_model.models.keys():
            if model_type in model_names:
                print(f"   ✅ {model_names[model_type]}")
    else:
        # Fallback nếu không có ensemble_model
        for model_type in ['vit', 'efficientnet', 'vit_new', 'efficientnet_new']:
            print(f"   ⚠️  {model_names[model_type]} (not loaded)")
            
    print(f"🎯 Ensemble voting system ready!")
    print("==========================================")
    
    app.run(host='0.0.0.0', port=8000, debug=True)
