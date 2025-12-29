from PyQt6.QtWidgets import QWidget, QVBoxLayout, QLabel, QPushButton
from PyQt6.QtCore import Qt, QTimer
from PyQt6.QtGui import QFont
from src.database.db_manager import DatabaseManager
from src.model.ai_model import AIModel
from datetime import datetime
import logging
import os

class UploadAndResultWidget(QWidget):
    def __init__(self, parent, translations):
        super().__init__(parent)
        self.parent = parent
        self.translations = translations
        self.is_waiting = True  # Trạng thái ban đầu là waiting
        self.result_data = None  # Lưu dữ liệu kết quả
        self.db_manager = DatabaseManager()  # Khởi tạo DatabaseManager
        self.image_path = None  # Lưu đường dẫn ảnh
        self.ai_model = AIModel()  # Khởi tạo mô hình AI
        self.logger = logging.getLogger('DermaApp')  # Sử dụng logger từ ứng dụng
        self.init_ui()

    def init_ui(self):
        self.layout = QVBoxLayout()
        self.layout.setSpacing(15)
        self.layout.setContentsMargins(20, 20, 20, 20)
        self.message_label = QLabel()
        self.message_label.setFont(QFont("Arial", 16))
        self.diagnosis_label = QLabel()
        self.confidence_label = QLabel()
        self.details_label = QLabel()
        self.back_btn = QPushButton()
        self.back_btn.setFixedHeight(50)
        self.title_label = QLabel()
        self.title_label.setFont(QFont("Arial", 20, QFont.Weight.Bold))

        self.layout.addWidget(self.title_label)
        self.layout.addWidget(self.message_label)
        self.layout.addWidget(self.diagnosis_label)
        self.layout.addWidget(self.confidence_label)
        self.layout.addWidget(self.details_label)
        self.layout.addWidget(self.back_btn)
        self.layout.addStretch()

        self.back_btn.clicked.connect(self.parent.show_main_screen)
        self.setLayout(self.layout)
        self.update_texts()

        # Simulate processing and transition to result
        QTimer.singleShot(2000, self.show_result)

    def set_image_path(self, image_path):
        """Đặt đường dẫn ảnh để xử lý và lưu vào database."""
        self.image_path = image_path
        self.logger.info(f"Image path set to: {image_path}")

    def show_result(self):
        self.is_waiting = False
        # Kiểm tra image_path trước khi dự đoán
        if not self.image_path or not os.path.exists(self.image_path):
            self.logger.error(f"Invalid image path: {self.image_path}")
            self.result_data = None
        else:
            # Sử dụng mô hình AI để dự đoán
            self.result_data = self.ai_model.predict(self.image_path)
            self.logger.info(f"Prediction result: {self.result_data}")

        # Lưu vào database nếu có kết quả và user_id
        if self.result_data and self.parent.current_user_id and self.image_path:
            success = self.db_manager.insert_history(
                self.parent.current_user_id,
                self.image_path,
                self.result_data["diagnosis"],
                float(self.result_data["confidence"]),  # Chuyển confidence sang float
                self.result_data["details"],
                datetime.now().strftime("%Y-%m-%d %H:%M:%S")  # Định dạng ngày giờ cho MySQL
            )
            if not success:
                self.logger.error("Failed to insert history into database")

        self.update_texts()

    def update_texts(self):
        if self.is_waiting:
            self.title_label.setText("")
            self.message_label.setText(self.translations[self.parent.current_language]["upload_waiting"])
            self.diagnosis_label.setText("")
            self.confidence_label.setText("")
            self.details_label.setText("")
            self.back_btn.setText("")
        else:
            self.title_label.setText(self.translations[self.parent.current_language]["result_title"])
            if self.result_data:
                self.diagnosis_label.setText(f"{self.translations[self.parent.current_language]['diagnosis']} {self.result_data['diagnosis']}")
                self.confidence_label.setText(f"{self.translations[self.parent.current_language]['confidence']} {self.result_data['confidence']}%")
                self.details_label.setText(f"{self.translations[self.parent.current_language]['details']} {self.result_data['details']}")
            else:
                self.diagnosis_label.setText(self.translations[self.parent.current_language]["upload_error"])
                self.confidence_label.setText("")
                self.details_label.setText("")
            self.back_btn.setText(self.translations[self.parent.current_language]["back_to_main"])