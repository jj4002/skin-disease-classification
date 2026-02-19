# ai_model.py

import os
import cv2
import torch
from torchvision import transforms
from efficientnet_pytorch import EfficientNet
import timm
from src.utils.config import Config

class AIModel:
    def __init__(self, model_type='vit'):
        """
        Khởi tạo AI Model
        :param model_type: 'vit', 'efficientnet', 'vit_new', 'efficientnet_new'
        """
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        self.model_type = model_type
        
        # Xác định số lớp dựa trên model type
        self.num_classes = self.get_num_classes()
        
        self.model = self.load_model()
        self.transform = self.get_transform()
        
        # Mapping class index → label (khác nhau cho các models)
        self.classes = self.get_class_mapping()
        
        print(f"🚀 Đã khởi tạo {model_type.upper()} model thành công!")

    def get_num_classes(self):
        """Xác định số lớp cho từng model"""
        if self.model_type in ['vit_new', 'efficientnet_new']:
            return 6  # Models mới có 6 lớp
        else:
            return 7  # Models cũ có 7 lớp

    def get_class_mapping(self):
        """Lấy mapping class phù hợp với số lớp"""
        if self.num_classes == 6:
            # Mapping cho models 6 lớp (bỏ class 'df')
            return {
                0: 'akiec',   # AK  - Actinic keratosis
                1: 'bcc',     # BCC - Basal cell carcinoma
                2: 'bkl',     # BKL - Benign keratosis
                3: 'mel',     # MEL - Melanoma (⚠️ đây mới là ung thư)
                4: 'nv',      # NV  - Melanocytic nevi
                5: 'vasc'     # VASC - Vascular lesions
            }
        else:
            # Mapping cho models 7 lớp (đầy đủ)
            return {
                0: 'akiec',   # AK  - Actinic keratosis
                1: 'bcc',     # BCC - Basal cell carcinoma
                2: 'bkl',     # BKL - Benign keratosis
                3: 'df',      # DF  - Dermatofibroma
                4: 'mel',     # MEL - Melanoma (⚠️ đây mới là ung thư)
                5: 'nv',      # NV  - Melanocytic nevi
                6: 'vasc'     # VASC - Vascular lesions
            }

    def get_transform(self):
        """Lấy transform phù hợp với từng model"""
        if self.model_type in ['vit', 'vit_new']:
            return transforms.Compose([
                transforms.ToPILImage(),
                transforms.Resize((384, 384)),
                transforms.ToTensor(),
                transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]),
            ])
        else:  # efficientnet or efficientnet_new
            return transforms.Compose([
                transforms.ToPILImage(),
                transforms.Resize((380, 380)),
                transforms.ToTensor(),
                transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]),
            ])

    def load_model(self):
        """Tải mô hình dựa trên loại được chọn"""
        if self.model_type in ['vit', 'vit_new']:
            return self.load_vit_model()
        else:
            return self.load_efficientnet_model()

    def load_vit_model(self):
        """Tải mô hình Vision Transformer từ thư mục weights/"""
        if self.model_type == 'vit':
            model_path = Config.MODEL_PATH
        else:  # vit_new
            model_path = Config.VIT_NEW_MODEL_PATH

        if not os.path.exists(model_path):
            raise FileNotFoundError(
                f"❌ Không tìm thấy mô hình ViT tại: {model_path}\n"
                f"Vui lòng kiểm tra file mô hình đã được đặt đúng vị trí."
            )

        try:
            print(f"🧠 Đang tải mô hình ViT từ: {model_path}")
            
            # ✅ Tạo model ViT: small, patch 16x16, input 384x384
            model = timm.create_model(
                'vit_small_patch16_384', 
                pretrained=False, 
                num_classes=self.num_classes  # Sử dụng số lớp động
            )
            
            # Load state_dict
            state_dict = torch.load(model_path, map_location=self.device)
            
            # Nếu lưu theo checkpoint có 'state_dict' → trích xuất
            if 'state_dict' in state_dict:
                state_dict = state_dict['state_dict']
            
            # Load trọng số
            model.load_state_dict(state_dict)
            model = model.to(self.device)
            model.eval()  # Chuyển sang chế độ dự đoán
            
            print("✅ Tải mô hình ViT thành công!")
            return model

        except Exception as e:
            raise RuntimeError(f"❌ Lỗi khi tải mô hình ViT: {e}")

    def load_efficientnet_model(self):
        """Tải mô hình EfficientNet-B4 từ thư mục weights/"""
        if self.model_type == 'efficientnet':
            model_path = Config.EFFICIENTNET_MODEL_PATH
        else:  # efficientnet_new
            model_path = Config.EFFICIENTNET_NEW_MODEL_PATH

        if not os.path.exists(model_path):
            raise FileNotFoundError(
                f"❌ Không tìm thấy mô hình EfficientNet tại: {model_path}\n"
                f"Vui lòng kiểm tra file mô hình đã được đặt đúng vị trí."
            )

        try:
            print(f"🧠 Đang tải mô hình EfficientNet từ: {model_path}")
            
            # Tạo model EfficientNet-B4
            model = EfficientNet.from_name('efficientnet-b4')
            model._fc = torch.nn.Linear(model._fc.in_features, self.num_classes)  # Sử dụng số lớp động

            # Load state_dict
            state_dict = torch.load(model_path, map_location=self.device)
            model.load_state_dict(state_dict)
            model = model.to(self.device)
            model.eval()  # Chuyển sang chế độ dự đoán
            
            print("✅ Tải mô hình EfficientNet thành công!")
            return model

        except Exception as e:
            raise RuntimeError(f"❌ Lỗi khi tải mô hình EfficientNet: {e}")

    def predict(self, image_path):
        """
        Dự đoán chẩn đoán cho ảnh tổn thương da
        :param image_path: đường dẫn tới file ảnh (.jpg, .png)
        :return: dict kết quả chẩn đoán
        """
        # Kiểm tra file ảnh
        if not os.path.exists(image_path):
            return {"error": "❌ Không tìm thấy ảnh. Vui lòng kiểm tra lại đường dẫn."}

        # Đọc ảnh
        image = cv2.imread(image_path)
        if image is None:
            return {"error": "❌ Không thể đọc ảnh. File bị hỏng hoặc định dạng không hỗ trợ."}

        image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

        # Tiền xử lý
        try:
            image = self.transform(image).unsqueeze(0).to(self.device)
        except Exception as e:
            return {"error": f"❌ Lỗi khi xử lý ảnh: {e}"}

        # Dự đoán
        with torch.no_grad():
            outputs = self.model(image)
            probs = torch.softmax(outputs, dim=1)[0]
            pred_idx = torch.argmax(probs).item()
            confidence = probs[pred_idx].item()

        label = self.classes[pred_idx]

        # ✅ Đổi: 'warning' → 'details' để khớp với widget
        details = ("⚠️ Nguy cơ UNG THƯ DA (Melanoma) - Cần khám bác sĩ ngay!" if label == "mel"
               else "✅ Không có dấu hiệu melanoma")
        
        # Trả kết quả - CHỈ chứa dữ liệu có thể serialize
        model_names = {
            'vit': 'Vision Transformer (ViT)',
            'efficientnet': 'EfficientNet-B4',
            'vit_new': 'Vision Transformer (ViT) V2',
            'efficientnet_new': 'EfficientNet-B4 Main'
        }
        
        result = {
            "diagnosis": label,
            "confidence": round(confidence * 100, 2),
            "is_malignant": label == "mel",
            "details": details,
            "model_used": model_names.get(self.model_type, "Unknown Model"),
            "model_type": self.model_type
        }
        return result

    def get_model_info(self):
        """Lấy thông tin về model hiện tại - CHỈ dữ liệu có thể serialize"""
        model_info = {
            'vit': {
                "model_name": "Vision Transformer (ViT)",
                "input_size": "384x384",
                "architecture": "Transformer-based"
            },
            'efficientnet': {
                "model_name": "EfficientNet-B4",
                "input_size": "380x380",
                "architecture": "CNN-based"
            },
            'vit_new': {
                "model_name": "Vision Transformer (ViT) V2",
                "input_size": "384x384",
                "architecture": "Transformer-based (V2)"
            },
            'efficientnet_new': {
                "model_name": "EfficientNet-B4 Main",
                "input_size": "380x380",
                "architecture": "CNN-based (Main)"
            }
        }
        
        info = model_info.get(self.model_type, {})
        info.update({
            "model_type": self.model_type,
            "device": str(self.device)  # Chuyển device thành string
        })
        return info