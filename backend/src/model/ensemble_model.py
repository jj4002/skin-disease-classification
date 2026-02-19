# ensemble_model.py

import os
import cv2
import torch
import numpy as np
from collections import Counter
from src.model.ai_model import AIModel
from src.utils.config import Config

class EnsembleModel:
    def __init__(self):
        """
        Khởi tạo Ensemble Model với 4 AI models
        """
        self.models = {}
        self.model_weights = {
            'vit': 1.0,           # Weight cho Vision Transformer gốc
            'efficientnet': 1.0,  # Weight cho EfficientNet-B4 gốc
            'vit_new': 1.2,       # Weight cao hơn cho ViT V2 (model mới)
            'efficientnet_new': 1.1  # Weight cao hơn cho EfficientNet Main
        }
        
        print("🚀 Đang khởi tạo Ensemble Model với 4 AI models...")
        self.load_all_models()
        print("✅ Ensemble Model đã sẵn sàng!")

    def load_all_models(self):
        """Tải tất cả 4 models"""
        model_types = ['vit', 'efficientnet', 'vit_new', 'efficientnet_new']
        
        for model_type in model_types:
            try:
                print(f"🧠 Đang tải model: {model_type}")
                self.models[model_type] = AIModel(model_type=model_type)
                print(f"✅ Đã tải thành công model: {model_type}")
            except Exception as e:
                print(f"❌ Lỗi khi tải model {model_type}: {e}")
                # Nếu model nào không tải được, bỏ qua nhưng giảm weight
                if model_type in self.model_weights:
                    del self.model_weights[model_type]

    def predict_ensemble(self, image_path):
        """
        Dự đoán sử dụng ensemble voting với logic thông minh cho AK (Actinic Keratosis)
        Logic mới:
        1. Chạy 2 model cũ trước (vit, efficientnet)
        2. Nếu có model nào dự đoán AK -> chỉ dùng 2 model cũ
        3. Nếu cả 2 model cũ đều không dự đoán AK -> bật thêm 2 model mới và vote với 4 models
        :param image_path: đường dẫn tới file ảnh
        :return: dict kết quả ensemble
        """
        if not self.models:
            return {"error": "❌ Không có model nào khả dụng"}

        print(f"🔄 Đang chạy ensemble prediction với logic AK cho: {image_path}")
        
        # Bước 1: Chạy 2 model cũ trước
        old_models = ['vit', 'efficientnet']
        old_predictions = {}
        old_results = {}
        
        print("🧠 Bước 1: Chạy 2 model cũ (vit, efficientnet)")
        for model_type in old_models:
            if model_type in self.models:
                try:
                    result = self.models[model_type].predict(image_path)
                    if 'error' not in result:
                        old_predictions[model_type] = {
                            'diagnosis': result['diagnosis'],
                            'confidence': result['confidence'],
                            'model_used': result['model_used']
                        }
                        old_results[model_type] = result
                        print(f"✅ {model_type}: {result['diagnosis']} ({result['confidence']:.1f}%)")
                    else:
                        print(f"❌ {model_type}: {result['error']}")
                except Exception as e:
                    print(f"❌ Lỗi khi dự đoán với {model_type}: {e}")
        
        # Bước 2: Kiểm tra có model nào dự đoán AK không
        # Cập nhật logic để nhận diện các mã AK: akiec, AK, Actinic Keratosis
        ak_detected = any(
            'akiec' in pred['diagnosis'].lower() or 
            'actinic keratosis' in pred['diagnosis'].lower() or 
            'ak' in pred['diagnosis'].lower() or
            pred['diagnosis'].lower() == 'ak'
            for pred in old_predictions.values()
        )
        
        if ak_detected:
            print("🎯 Phát hiện AK từ model cũ -> chỉ sử dụng 2 model cũ")
            final_result = self.apply_voting_logic(old_predictions, old_results, models_used="old_only")
            final_result['voting_strategy'] = 'AK_detected_old_models_only'
            final_result['models_count'] = len(old_predictions)
            final_result['ak_detection_reason'] = f"AK detected in old models: {[k for k, v in old_predictions.items() if 'akiec' in v['diagnosis'].lower()]}"
            return final_result
        
        print("🚀 Không phát hiện AK -> bật thêm 2 model mới và thực hiện voting với 4 models")
        
        # Bước 3: Chạy thêm 2 model mới
        new_models = ['vit_new', 'efficientnet_new']
        all_predictions = old_predictions.copy()
        all_results = old_results.copy()
        
        print("🧠 Bước 3: Chạy thêm 2 model mới (vit_new, efficientnet_new)")
        for model_type in new_models:
            if model_type in self.models:
                try:
                    result = self.models[model_type].predict(image_path)
                    if 'error' not in result:
                        all_predictions[model_type] = {
                            'diagnosis': result['diagnosis'],
                            'confidence': result['confidence'],
                            'model_used': result['model_used']
                        }
                        all_results[model_type] = result
                        print(f"✅ {model_type}: {result['diagnosis']} ({result['confidence']:.1f}%)")
                    else:
                        print(f"❌ {model_type}: {result['error']}")
                except Exception as e:
                    print(f"❌ Lỗi khi dự đoán với {model_type}: {e}")

        if not all_predictions:
            return {"error": "❌ Không có model nào cho kết quả hợp lệ"}

        # Áp dụng ensemble voting logic với 4 models
        final_result = self.apply_voting_logic(all_predictions, all_results, models_used="all_four")
        final_result['voting_strategy'] = 'no_AK_all_models_voting'
        final_result['models_count'] = len(all_predictions)
        
        return final_result

    def apply_voting_logic(self, predictions, all_results, models_used="all_four"):
        """
        Áp dụng logic voting thông minh với thông tin chi tiết về model đưa ra kết quả cuối cùng
        :param predictions: dictionary predictions từ các models
        :param all_results: dictionary toàn bộ results từ các models
        :param models_used: "old_only" hoặc "all_four" để biết số models được sử dụng
        :return: dict kết quả với thông tin chi tiết
        """
        # Thu thập tất cả diagnoses và confidences
        diagnoses = [pred['diagnosis'] for pred in predictions.values()]
        confidences = {model_type: pred['confidence'] for model_type, pred in predictions.items()}
        
        # Đếm số lượng mỗi nhãn
        diagnosis_counts = Counter(diagnoses)
        most_common = diagnosis_counts.most_common()
        
        print(f"📊 Diagnosis counts: {dict(diagnosis_counts)}")
        
        # Variables để lưu thông tin model đưa ra kết quả cuối cùng
        final_diagnosis = ""
        final_confidence = 0
        winning_model = ""
        winning_model_display_name = ""
        voting_method = ""
        
        # Logic voting
        if len(most_common) == 1:
            # Trường hợp 1: Tất cả models đều dự đoán cùng 1 nhãn (Unanimous)
            final_diagnosis = most_common[0][0]
            # Tìm model có confidence cao nhất với nhãn này
            best_model = max(
                [model for model, pred in predictions.items() if pred['diagnosis'] == final_diagnosis],
                key=lambda x: confidences[x]
            )
            final_confidence = confidences[best_model]
            winning_model = best_model
            winning_model_display_name = predictions[best_model]['model_used']
            voting_method = f"Unanimous ({len(predictions)}/{len(predictions)}) - Best: {winning_model_display_name}"
            
        elif most_common[0][1] >= max(2, len(predictions) // 2 + 1):
            # Trường hợp 2: Majority (>50% models cùng nhãn)
            final_diagnosis = most_common[0][0]
            # Tính confidence trung bình của các models cùng nhãn
            same_diagnosis_models = [model for model, pred in predictions.items() 
                                   if pred['diagnosis'] == final_diagnosis]
            avg_confidence = np.mean([confidences[model] for model in same_diagnosis_models])
            final_confidence = round(avg_confidence, 2)
            winning_model = max(same_diagnosis_models, key=lambda x: confidences[x])
            winning_model_display_name = predictions[winning_model]['model_used']
            voting_method = f"Majority ({most_common[0][1]}/{len(predictions)}) - Lead: {winning_model_display_name}"
            
        else:
            # Trường hợp 3: Split hoặc tie -> chọn confidence cao nhất
            best_model = max(predictions.keys(), key=lambda x: confidences[x])
            final_diagnosis = predictions[best_model]['diagnosis']
            final_confidence = confidences[best_model]
            winning_model = best_model
            winning_model_display_name = predictions[best_model]['model_used']
            voting_method = f"Split decision - Highest confidence: {winning_model_display_name}"

        print(f"🎯 Kết quả cuối cùng: {final_diagnosis} ({final_confidence}%) từ {winning_model_display_name}")
        print(f"🗳️ Voting method: {voting_method}")

        # Tạo kết quả chi tiết với thông tin đầy đủ
        result = {
            'diagnosis': final_diagnosis,
            'disease': final_diagnosis,  # Compatibility
            'confidence': final_confidence,
            'modelUsed': 'ensemble',
            'winning_model': winning_model,
            'winning_model_display': winning_model_display_name,
            'voting_method': voting_method,
            'models_used_type': models_used,
            'individualResults': {
                model_type: {
                    'disease': pred['diagnosis'],
                    'diagnosis': pred['diagnosis'],
                    'confidence': pred['confidence'],
                    'model_used': pred['model_used'],
                    'modelName': pred['model_used'],
                    'isValid': True
                }
                for model_type, pred in predictions.items()
            },
            'ensemble': {
                'votingStrategy': voting_method,
                'consensusLevel': most_common[0][1] if most_common else 1,
                'totalModels': len(predictions),
                'successfulModels': len([p for p in predictions.values() if p['confidence'] > 50]),
                'results': [
                    {
                        'model': model_type,
                        'diagnosis': pred['diagnosis'],
                        'confidence': pred['confidence'],
                        'model_used': pred['model_used']
                    }
                    for model_type, pred in predictions.items()
                ]
            },
            'votingDetails': {
                'voting_strategy': voting_method,
                'winning_model': winning_model,
                'winning_model_display': winning_model_display_name,
                'diagnosis_counts': dict(diagnosis_counts),
                'models_participated': list(predictions.keys()),
                'models_used_type': models_used,
                'final_decision_reason': f"Selected {final_diagnosis} with {final_confidence}% confidence from {winning_model_display_name}"
            }
        }

        return result

    def calculate_weighted_confidence(self, predictions, final_diagnosis):
        """Tính confidence có trọng số dựa trên model weights"""
        total_weight = 0
        weighted_sum = 0
        
        for model_type, pred in predictions.items():
            if pred['diagnosis'] == final_diagnosis and model_type in self.model_weights:
                weight = self.model_weights[model_type]
                weighted_sum += pred['confidence'] * weight
                total_weight += weight
        
        if total_weight > 0:
            return round(weighted_sum / total_weight, 2)
        else:
            return predictions[list(predictions.keys())[0]]['confidence']

    def calculate_consensus_level(self, diagnoses):
        """Tính mức độ đồng thuận giữa các models"""
        total_models = len(diagnoses)
        if total_models == 0:
            return "Unknown"
        
        diagnosis_counts = Counter(diagnoses)
        max_count = max(diagnosis_counts.values())
        
        if max_count == total_models:
            return "Complete Consensus"
        elif max_count >= total_models * 0.75:
            return "Strong Consensus"
        elif max_count >= total_models * 0.5:
            return "Moderate Consensus"
        else:
            return "Low Consensus"

    def get_recommendation_strength(self, diagnosis, confidence, num_models):
        """Đánh giá độ mạnh của khuyến cáo"""
        if diagnosis == "mel":  # Melanoma - quan trọng nhất
            if confidence >= 85 and num_models >= 3:
                return "Urgent - Immediate Medical Attention"
            elif confidence >= 70:
                return "High Priority - Consult Dermatologist Soon"
            else:
                return "Moderate Priority - Medical Consultation Recommended"
        else:
            if confidence >= 90 and num_models >= 3:
                return "High Confidence - Monitor Regularly"
            elif confidence >= 75:
                return "Good Confidence - Routine Check-up"
            else:
                return "Low Confidence - Consider Second Opinion"

    def get_ensemble_info(self):
        """Lấy thông tin về ensemble system"""
        return {
            "total_models": len(self.models),
            "available_models": list(self.models.keys()),
            "model_weights": self.model_weights,
            "ensemble_type": "Smart Voting Ensemble",
            "voting_strategy": "Majority with confidence weighting"
        }
