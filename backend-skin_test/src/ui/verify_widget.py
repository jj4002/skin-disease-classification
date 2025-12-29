from PyQt6.QtWidgets import QWidget, QVBoxLayout, QPushButton, QLabel, QLineEdit
from PyQt6.QtCore import Qt
from PyQt6.QtGui import QFont

class VerifyWidget(QWidget):
    def __init__(self, parent, email, translations):
        super().__init__(parent)
        self.parent = parent
        self.email = email
        self.translations = translations
        self.init_ui()

    def init_ui(self):
        layout = QVBoxLayout()
        layout.setSpacing(15)
        layout.setContentsMargins(20, 20, 20, 20)
        self.message_label = QLabel()
        self.message_label.setFont(QFont("Arial", 16))
        self.otp_input = QLineEdit()
        self.back_btn = QPushButton()

        layout.addWidget(self.message_label)
        layout.addWidget(QLabel(self.translations[self.parent.current_language]["otp_label"]))
        layout.addWidget(self.otp_input)
        layout.addWidget(self.back_btn)
        layout.addStretch()

        self.back_btn.clicked.connect(self.parent.show_login_screen)

        self.setLayout(layout)
        self.update_texts()

    def update_texts(self):
        self.setWindowTitle(self.translations[self.parent.current_language]["verify_title"])
        self.message_label.setText(self.translations[self.parent.current_language]["verify_message"].format(self.email))
        self.back_btn.setText(self.translations[self.parent.current_language]["back_to_login"])