import sys
from PyQt6.QtWidgets import QApplication, QMainWindow
from PyQt6.QtCore import Qt
from src.ui.login_widget import LoginWidget
from src.ui.register_widget import RegisterWidget
from src.ui.verify_widget import VerifyWidget
from src.ui.main_widget import MainWidget
from src.ui.upload_and_result_widget import UploadAndResultWidget
from src.utils.config import Config
from src.utils.logger import setup_logger
from src.utils.translations import TRANSLATIONS
from src.database.db_manager import DatabaseManager

class DermatologyApp(QMainWindow):
    def __init__(self):
        super().__init__()
        self.logger = setup_logger()
        self.current_language = Config.DEFAULT_LANGUAGE
        self.current_user_id = None
        self.db_manager = DatabaseManager()
        self.history_data = []  # Thêm thuộc tính history_data
        self.init_ui()

    def init_ui(self):
        """Khởi tạo giao diện chính của ứng dụng."""
        # Thiết lập kích thước cửa sổ
        screen = QApplication.primaryScreen().availableGeometry()
        width = int(screen.width() * Config.WINDOW_WIDTH)
        height = int(screen.height() * Config.WINDOW_HEIGHT)
        self.setGeometry(0, 0, width, height)
        self.center_window()
        
        # Thiết lập tiêu đề và stylesheet
        self.setWindowTitle(TRANSLATIONS[self.current_language]["login_title"])
        try:
            with open('assets/styles/style.qss', 'r') as f:
                self.setStyleSheet(f.read())
        except FileNotFoundError:
            self.logger.error("Stylesheet file not found.")
        
        # Hiển thị màn hình đăng nhập
        self.show_login_screen()

    def center_window(self):
        """Căn giữa cửa sổ trên màn hình."""
        screen = QApplication.primaryScreen().availableGeometry()
        size = self.geometry()
        self.move(int((screen.width() - size.width()) / 2),
                 int((screen.height() - size.height()) / 2))

    def set_language(self, language):
        """Thay đổi ngôn ngữ và cập nhật giao diện."""
        self.current_language = language
        self.update_ui_texts()
        self.logger.info(f"Language changed to {language}")

    def update_ui_texts(self):
        """Cập nhật văn bản giao diện dựa trên ngôn ngữ hiện tại."""
        self.setWindowTitle(TRANSLATIONS[self.current_language]["login_title"])
        if hasattr(self, 'current_widget'):
            self.current_widget.update_texts()

    def set_user_id(self, user_id):
        """Lưu ID người dùng hiện tại."""
        self.current_user_id = user_id
        self.logger.info(f"User ID set to {user_id}")

    def update_history_data(self):
        """Cập nhật dữ liệu lịch sử từ database dựa trên user_id."""
        if self.current_user_id:
            history = self.db_manager.get_history(self.current_user_id)
            self.history_data = [
                {"id": str(row[0]), "image": row[1], "diagnosis": row[2], "date": str(row[3])}
                for row in history
            ]
            self.logger.info(f"Updated history data for user {self.current_user_id}")

    def show_login_screen(self):
        """Hiển thị màn hình đăng nhập."""
        self.current_widget = LoginWidget(self, TRANSLATIONS)
        self.setCentralWidget(self.current_widget)
        self.logger.info("Showing login screen")

    def show_register_screen(self):
        """Hiển thị màn hình đăng ký."""
        self.current_widget = RegisterWidget(self, TRANSLATIONS)
        self.setCentralWidget(self.current_widget)
        self.logger.info("Showing register screen")

    def show_verify_screen(self, email):
        """Hiển thị màn hình xác minh OTP."""
        self.current_widget = VerifyWidget(self, email, TRANSLATIONS)
        self.setCentralWidget(self.current_widget)
        self.logger.info(f"Showing verify screen for email: {email}")

    def show_main_screen(self):
        """Hiển thị màn hình chính."""
        self.update_history_data()  # Cập nhật lịch sử trước khi hiển thị
        self.current_widget = MainWidget(self, TRANSLATIONS)
        self.setCentralWidget(self.current_widget)
        self.logger.info("Showing main screen")

    def show_upload_and_result_screen(self, image_path=None, success=True, result_data=None):
        self.current_widget = UploadAndResultWidget(self, TRANSLATIONS)
        if image_path:
            self.current_widget.set_image_path(image_path)  # Truyền đường dẫn ảnh
        self.setCentralWidget(self.current_widget)
        self.logger.info("Showing upload and result screen")

    def closeEvent(self, event):
        """Xử lý sự kiện đóng ứng dụng."""
        self.db_manager.close()
        self.logger.info("Application closed")
        event.accept()

if __name__ == '__main__':
    app = QApplication(sys.argv)
    window = DermatologyApp()
    window.show()
    sys.exit(app.exec())