from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import uuid
from werkzeug.utils import secure_filename
from src.model.ensemble_model import EnsembleModel
from src.utils.config import Config
import json

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = Config.UPLOAD_DIR
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'bmp'}
MAX_CONTENT_LENGTH = 16 * 1024 * 1024

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = MAX_CONTENT_LENGTH

print("🚀 Đang khởi tạo Ensemble Model với 4 AI models...")

try:
    ensemble_model = EnsembleModel()
    print("✅ Ensemble Model sẵn sàng với tất cả models!")
except Exception as e:
    print(f"❌ Ensemble Model failed: {e}")
    ensemble_model = None

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def clean_result_for_json(result):
    if isinstance(result, dict):
        cleaned = {}
        for key, value in result.items():
            if key in ['model', 'transform', 'device', 'classes']:
                continue
            if isinstance(value, (dict, list)):
                cleaned[key] = clean_result_for_json(value)
            else:
                try:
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
            'version': '2.0.0 - Ensemble'
        })
    except Exception as e:
        return jsonify({'status': 'unhealthy', 'error': str(e)}), 500

@app.route('/api/models', methods=['GET'])
def get_models_info():
    try:
        if not ensemble_model:
            return jsonify({
                'success': False,
                'error': 'Ensemble model not available',
                'models': {}
            })
        
        ensemble_info = ensemble_model.get_ensemble_info()
        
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
        return jsonify({'error': f'Lỗi server: {str(e)}'}), 500

@app.route('/api/diagnose', methods=['POST'])
def diagnose_with_ensemble():
    try:
        if not ensemble_model:
            return jsonify({
                'success': False,
                'error': 'Ensemble model not available'
            }), 503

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

        if not os.path.exists(app.config['UPLOAD_FOLDER']):
            os.makedirs(app.config['UPLOAD_FOLDER'])
        
        filename = secure_filename(file.filename)
        unique_filename = f"{uuid.uuid4()}_{filename}"
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], unique_filename)
        file.save(filepath)
        
        print(f"🖼️  File uploaded: {unique_filename}")
        print("🔄 Starting ensemble prediction with 4 models...")
        
        result = ensemble_model.predict_ensemble(filepath)
        
        if 'error' in result:
            return jsonify({'success': False, 'error': result['error']}), 500
        
        clean_result = clean_result_for_json(result)
        
        print(f"✅ Ensemble prediction: {result['diagnosis']} ({result['confidence']}%)")

        return jsonify({
            'success': True,
            'result': clean_result,
            'message': 'Chẩn đoán thành công với Ensemble AI',
            'timestamp': '2024-08-18T00:00:00.000Z'
        })

    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'Lỗi server: {str(e)}'
        }), 500

@app.route('/api/upload', methods=['POST'])
def upload_image():
    try:
        if 'image' not in request.files:
            return jsonify({'error': 'Không có file ảnh được gửi'}), 400
        
        file = request.files['image']
        if file.filename == '':
            return jsonify({'error': 'Không có file được chọn'}), 400
        
        if not allowed_file(file.filename):
            return jsonify({'error': 'Định dạng file không được hỗ trợ'}), 400
        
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
        return jsonify({'error': f'Lỗi server: {str(e)}'}), 500

if __name__ == '__main__':
    print("🚀 Khởi động Skin Disease AI API Server...")
    print(f"📁 Upload folder: {os.path.abspath(UPLOAD_FOLDER)}")
    print(f"📦 Weights folder: {os.path.abspath(Config.WEIGHTS_DIR)}")
    print("🌐 Server sẽ chạy tại: http://localhost:8000")
    print("🧠 Ensemble Models available:")
    
    if ensemble_model and hasattr(ensemble_model, 'models'):
        model_names = {
            'vit': 'Vision Transformer (ViT)',
            'efficientnet': 'EfficientNet-B4',
            'vit_new': 'Vision Transformer (ViT) V2',
            'efficientnet_new': 'EfficientNet-B4 Main'
        }
        for model_type in ensemble_model.models.keys():
            if model_type in model_names:
                print(f"   ✅ {model_names[model_type]}")
    
    print("🎯 Ensemble voting system ready!")
    print("==========================================")
    
    app.run(host='0.0.0.0', port=8000, debug=True)
