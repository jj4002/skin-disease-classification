from PyQt6.QtWidgets import QWidget, QFormLayout, QPushButton, QLineEdit, QLabel, QVBoxLayout, QComboBox, QCheckBox, QHBoxLayout, QMessageBox, QDateEdit
from PyQt6.QtCore import Qt, QRegularExpression, QDate
from PyQt6.QtGui import QRegularExpressionValidator
import smtplib
from email.mime.text import MIMEText
import random
import string
from src.database.db_manager import DatabaseManager  # Import DatabaseManager

class RegisterWidget(QWidget):
    def __init__(self, parent, translations):
        super().__init__(parent)
        self.parent = parent
        self.translations = translations
        self.otp = None
        self.email_to_verify = None  # Biến tạm toàn cục để lưu email
        self.db_manager = DatabaseManager()  # Khởi tạo DatabaseManager
        self.main_layout = QVBoxLayout()
        self.main_layout.setAlignment(Qt.AlignmentFlag.AlignCenter)
        self.setLayout(self.main_layout)
        self.show_email_screen()

    def show_email_screen(self):
        # Xóa nội dung cũ trong main_layout
        for i in reversed(range(self.main_layout.count())):
            self.main_layout.itemAt(i).widget().setParent(None)

        self.layout = QFormLayout()
        self.layout.setSpacing(15)
        self.layout.setContentsMargins(20, 20, 20, 20)
        
        # Email input
        self.email_input = QLineEdit()
        self.email_input.setFixedWidth(250)  # Tăng chiều dài ô nhập
        self.layout.addRow(QLabel(self.translations.get(self.parent.current_language, {}).get("email", "Email:")), self.email_input)
        
        # OTP input
        self.otp_input = QLineEdit()
        self.otp_input.setFixedWidth(250)  # Tăng chiều dài ô nhập
        self.layout.addRow(QLabel(self.translations.get(self.parent.current_language, {}).get("otp_label", "Enter OTP:")), self.otp_input)
        
        # Buttons
        self.send_otp_btn = QPushButton()
        self.send_otp_btn.setFixedWidth(100)  # Giảm kích thước button
        self.send_otp_btn.setFixedHeight(30)
        self.verify_otp_btn = QPushButton()
        self.verify_otp_btn.setFixedWidth(100)  # Giảm kích thước button
        self.verify_otp_btn.setFixedHeight(30)
        self.back_btn = QPushButton()
        self.back_btn.setFixedWidth(100)  # Giảm kích thước button
        self.back_btn.setFixedHeight(30)

        self.layout.addWidget(self.send_otp_btn)
        self.layout.addWidget(self.verify_otp_btn)
        self.layout.addWidget(self.back_btn)

        container = QWidget()
        container.setLayout(self.layout)
        self.main_layout.addWidget(container)

        self.send_otp_btn.clicked.connect(self.send_otp)
        self.verify_otp_btn.clicked.connect(self.verify_otp)
        self.back_btn.clicked.connect(self.parent.show_login_screen)

        self.update_texts_email()

    def update_texts_email(self):
        self.send_otp_btn.setText(self.translations.get(self.parent.current_language, {}).get("send_otp", "Send OTP"))
        self.verify_otp_btn.setText(self.translations.get(self.parent.current_language, {}).get("verify_btn", "Verify OTP"))
        self.back_btn.setText(self.translations.get(self.parent.current_language, {}).get("back_to_login", "Back to Login"))

    def send_otp(self):
        email = self.email_input.text()
        if self.validate_email(email)[0]:  # Kiểm tra email hợp lệ
            self.email_to_verify = email
            self.otp = ''.join(random.choices(string.digits, k=6))  # Tạo OTP 6 chữ số
            self.send_email_otp()
            QMessageBox.information(self, self.translations.get(self.parent.current_language, {}).get("verify_title", "Verify"),
                                  self.translations.get(self.parent.current_language, {}).get("verify_message", "Please verify your email: {}").format(email))
        else:
            QMessageBox.warning(self, "Error", self.validate_email(email)[1])

    def send_email_otp(self):
        # Cấu hình email gửi OTP (thay YOUR_EMAIL và YOUR_APP_PASSWORD bằng thông tin thật)
        sender_email = "nq2019dangthibichtram070204@gmail.com"
        sender_password = "ljnb zmso quhf ioqm"  # Mật khẩu ứng dụng Gmail
        receiver_email = self.email_to_verify
        subject = "Your OTP for Registration"
        body = f"Your OTP is: {self.otp}"

        msg = MIMEText(body)
        msg['Subject'] = subject
        msg['From'] = sender_email
        msg['To'] = receiver_email

        try:
            server = smtplib.SMTP('smtp.gmail.com', 587)
            server.starttls()
            server.login(sender_email, sender_password)
            server.sendmail(sender_email, receiver_email, msg.as_string())
            server.quit()
            print(f"OTP sent to {receiver_email}")
        except Exception as e:
            QMessageBox.warning(self, "Error", f"Failed to send OTP: {str(e)}")

    def verify_otp(self):
        entered_otp = self.otp_input.text()
        if entered_otp == self.otp:
            QMessageBox.information(self, "Success", "OTP verified successfully!")
            self.show_register_screen()  # Chuyển sang màn hình đăng ký
        else:
            QMessageBox.warning(self, "Error", "Invalid OTP. Please try again.")

    def show_register_screen(self):
        # Xóa nội dung cũ trong main_layout
        for i in reversed(range(self.main_layout.count())):
            self.main_layout.itemAt(i).widget().setParent(None)

        self.layout = QFormLayout()
        self.layout.setSpacing(15)
        self.layout.setContentsMargins(20, 20, 20, 20)
        
        # Name input
        self.name_input = QLineEdit()
        self.name_input.setFixedWidth(250)  # Tăng chiều dài ô nhập
        
        # Birthday input
        self.birthday_input = QDateEdit()
        self.birthday_input.setCalendarPopup(True)
        self.birthday_input.setDisplayFormat("dd-MM-yyyy")
        self.birthday_input.setFixedWidth(250)  # Tăng chiều dài ô nhập
        
        # Gender combo box
        self.gender_combo = QComboBox()
        self.gender_combo.setFixedWidth(250)  # Tăng chiều dài combo
        gender_options = [
            self.translations.get(self.parent.current_language, {}).get("male", "Male"),
            self.translations.get(self.parent.current_language, {}).get("female", "Female"),
            self.translations.get(self.parent.current_language, {}).get("other", "Other")
        ]
        self.gender_combo.addItems(gender_options)
        
        # Medical history
        self.medical_history_check = QCheckBox(self.translations.get(self.parent.current_language, {}).get("medical_history", "Medical History"))
        self.medical_history_combo = QComboBox()
        self.medical_history_combo.setFixedWidth(250)  # Tăng chiều dài combo
        self.medical_history_combo.addItems(["Eczema", "Psoriasis", "Acne", "Dermatitis", "Other"])
        self.medical_history_input = QLineEdit()
        self.medical_history_input.setFixedWidth(250)  # Tăng chiều dài ô nhập
        self.medical_history_input.setVisible(False)
        self.medical_history_combo.currentTextChanged.connect(self.toggle_medical_input)

        # Ban đầu ẩn combo box và input
        self.medical_history_combo.setVisible(False)
        self.medical_history_input.setVisible(False)

        # Phone input
        self.phone_input = QLineEdit()
        self.phone_input.setValidator(QRegularExpressionValidator(QRegularExpression("[0-9]{10}")))
        self.phone_input.setFixedWidth(250)  # Tăng chiều dài ô nhập
        
        # Email input (sử dụng email đã xác nhận)
        self.email_input = QLineEdit(self.email_to_verify)
        self.email_input.setReadOnly(True)  # Email không thể chỉnh sửa
        self.email_input.setFixedWidth(250)  # Tăng chiều dài ô nhập
        
        # Password inputs
        self.password_input = QLineEdit()
        self.password_input.setEchoMode(QLineEdit.EchoMode.Password)
        self.password_input.setFixedWidth(250)  # Tăng chiều dài ô nhập
        self.password_confirm_input = QLineEdit()
        self.password_confirm_input.setEchoMode(QLineEdit.EchoMode.Password)
        self.password_confirm_input.setFixedWidth(250)  # Tăng chiều dài ô nhập
        
        self.register_btn = QPushButton()
        self.register_btn.setFixedWidth(100)  # Giảm kích thước button
        self.register_btn.setFixedHeight(30)
        self.back_btn = QPushButton()
        self.back_btn.setFixedWidth(100)  # Giảm kích thước button
        self.back_btn.setFixedHeight(30)

        self.layout.addRow(QLabel(self.translations.get(self.parent.current_language, {}).get("name", "Name")), self.name_input)
        self.layout.addRow(QLabel(self.translations.get(self.parent.current_language, {}).get("birthday", "Birthday")), self.birthday_input)
        self.layout.addRow(QLabel(self.translations.get(self.parent.current_language, {}).get("gender", "Gender")), self.gender_combo)
        self.layout.addRow(self.medical_history_check)
        self.layout.addRow(QLabel(""), self.medical_history_combo)
        self.layout.addRow(QLabel(""), self.medical_history_input)
        self.layout.addRow(QLabel(self.translations.get(self.parent.current_language, {}).get("phone", "Phone")), self.phone_input)
        self.layout.addRow(QLabel(self.translations.get(self.parent.current_language, {}).get("email", "Email")), self.email_input)
        self.layout.addRow(QLabel(self.translations.get(self.parent.current_language, {}).get("password", "Password")), self.password_input)
        self.layout.addRow(QLabel(self.translations.get(self.parent.current_language, {}).get("password_confirm", "Confirm Password")), self.password_confirm_input)
        self.layout.addWidget(self.register_btn)
        self.layout.addWidget(self.back_btn)

        self.medical_history_check.stateChanged.connect(self.toggle_medical_combo)
        self.register_btn.clicked.connect(self.register)
        self.back_btn.clicked.connect(self.show_email_screen)  # Quay lại màn hình email

        container = QWidget()
        container.setLayout(self.layout)
        self.main_layout.addWidget(container)

        self.update_texts()

    def update_texts(self):
        self.register_btn.setText(self.translations.get(self.parent.current_language, {}).get("register_btn", "Register"))
        self.back_btn.setText(self.translations.get(self.parent.current_language, {}).get("back_to_login", "Back to Login"))
        self.medical_history_check.setText(self.translations.get(self.parent.current_language, {}).get("medical_history", "Medical History"))
        self.gender_combo.clear()
        self.gender_combo.addItems([
            self.translations.get(self.parent.current_language, {}).get("male", "Male"),
            self.translations.get(self.parent.current_language, {}).get("female", "Female"),
            self.translations.get(self.parent.current_language, {}).get("other", "Other")
        ])

    def toggle_medical_combo(self, state):
        if state == Qt.CheckState.Checked.value:
            self.medical_history_combo.setVisible(True)
            self.medical_history_input.setVisible(False)
        else:
            self.medical_history_combo.setVisible(False)
            self.medical_history_input.setVisible(False)

    def toggle_medical_input(self, text):
        if text == "Other":
            self.medical_history_input.setVisible(True)
        else:
            self.medical_history_input.setVisible(False)

    # Ràng buộc kiểm tra
    def validate_name(self, name):
        import re
        if not name or not re.match("^[a-zA-Z\s]+$", name):
            return False, "Name must contain only letters and spaces."
        return True, ""

    def validate_phone(self, phone):
        if not phone or len(phone) != 10 or not phone.isdigit():
            return False, "Phone must be exactly 10 digits."
        return True, ""

    def validate_email(self, email):
        import re
        if not email or not re.match(r"^[a-zA-Z0-9._%+-]+@gmail\.com$", email):
            return False, "Email must end with @gmail.com."
        return True, ""

    def validate_password_match(self, password, confirm_password):
        if not password or not confirm_password or password != confirm_password:
            return False, "Passwords do not match."
        return True, ""

    def validate_required_fields(self, name, phone, email, password, confirm_password):
        if not name or not phone or not email or not password or not confirm_password:
            return False, "All required fields must be filled."
        return True, ""

    def register(self):
        name = self.name_input.text()
        # Chuyển đổi ngày từ dd-MM-yyyy sang YYYY-MM-DD cho MySQL
        birthday_date = self.birthday_input.date()
        birthday = birthday_date.toString("yyyy-MM-dd")  # Sử dụng định dạng YYYY-MM-DD
        medical_history = self.medical_history_input.text() if self.medical_history_input.isVisible() else self.medical_history_combo.currentText() if self.medical_history_check.isChecked() else None
        phone = self.phone_input.text()
        email = self.email_to_verify  # Sử dụng email đã xác nhận
        password = self.password_input.text()
        confirm_password = self.password_confirm_input.text()

        # Kiểm tra các ràng buộc
        validations = [
            self.validate_required_fields(name, phone, email, password, confirm_password),
            self.validate_name(name),
            self.validate_phone(phone),
            self.validate_email(email),
            self.validate_password_match(password, confirm_password)
        ]

        for is_valid, message in validations:
            if not is_valid:
                QMessageBox.warning(self, "Error", message)
                return

        # Lưu vào database
        user_id = self.db_manager.insert_user(name, birthday, medical_history, phone, email, password)
        if user_id:
            QMessageBox.information(self, "Success", f"Registration successful for {email}")
            self.parent.show_login_screen()  # Quay lại màn hình đăng nhập sau khi đăng ký thành công
        else:
            QMessageBox.warning(self, "Error", "Failed to register user. Please try again.")

    def closeEvent(self, event):
        self.db_manager.close()  # Đóng kết nối database khi widget bị đóng
        event.accept()
