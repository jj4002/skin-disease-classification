from PyQt6.QtWidgets import QWidget, QFormLayout, QPushButton, QLineEdit, QLabel, QVBoxLayout, QMessageBox
from PyQt6.QtCore import Qt
from src.database.db_manager import DatabaseManager
from src.utils.logger import setup_logger
import bcrypt

class LoginWidget(QWidget):
    def __init__(self, parent, translations):
        super().__init__(parent)
        self.parent = parent
        self.translations = translations
        self.db_manager = DatabaseManager()
        self.logger = setup_logger()
        self.init_ui()

    def init_ui(self):
        layout = QFormLayout()
        layout.setSpacing(15)
        layout.setContentsMargins(20, 20, 20, 20)
        
        self.username_input = QLineEdit()
        self.password_input = QLineEdit()
        self.password_input.setEchoMode(QLineEdit.EchoMode.Password)
        self.login_btn = QPushButton()
        self.register_link = QPushButton()
        self.register_link.setObjectName("registerLink")

        layout.addRow(QLabel(self.translations[self.parent.current_language]["username"]), self.username_input)
        layout.addRow(QLabel(self.translations[self.parent.current_language]["password"]), self.password_input)
        layout.addWidget(self.login_btn)
        layout.addWidget(self.register_link)

        self.login_btn.clicked.connect(self.login)
        self.register_link.clicked.connect(self.parent.show_register_screen)

        container = QWidget()
        container.setLayout(layout)
        main_layout = QVBoxLayout()
        main_layout.addWidget(container)
        main_layout.setAlignment(Qt.AlignmentFlag.AlignCenter)
        self.setLayout(main_layout)
        self.update_texts()

    def update_texts(self):
        self.login_btn.setText(self.translations[self.parent.current_language]["login_btn"])
        self.register_link.setText(self.translations[self.parent.current_language]["register_link"])

    def login(self):
        email = self.username_input.text()
        password = self.password_input.text()
        
        user = self.db_manager.verify_user(email, password)
        if user:
            user_id = user[0]  # Lấy id từ tuple (vị trí 0 là id trong kết quả query)
            self.logger.info(f"User {email} (ID: {user_id}) logged in successfully")
            self.parent.set_user_id(user_id)  # Lưu user_id thực tế
            self.parent.show_main_screen()
        else:
            self.logger.warning(f"Login failed for email {email}")
            QMessageBox.warning(self, "Error", "Invalid email or password.")
