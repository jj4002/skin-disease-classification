from PyQt6.QtWidgets import QWidget, QVBoxLayout, QTabWidget, QLabel, QPushButton, QComboBox, QTableWidget, QTableWidgetItem, QFileDialog
from PyQt6.QtCore import Qt
from PyQt6.QtGui import QFont
import os

class MainWidget(QWidget):
    def __init__(self, parent, translations):
        super().__init__(parent)
        self.parent = parent
        self.translations = translations
        self.init_ui()

    def init_ui(self):
        layout = QVBoxLayout()
        layout.setSpacing(15)
        layout.setContentsMargins(20, 20, 20, 20)
        self.tabs = QTabWidget()
        self.main_tab = QWidget()
        self.history_tab = QWidget()

        # Main tab
        main_layout = QVBoxLayout()
        main_layout.setSpacing(15)
        self.title_label = QLabel()
        self.title_label.setFont(QFont("Arial", 20, QFont.Weight.Bold))
        self.upload_btn = QPushButton()
        self.upload_btn.setFixedHeight(50)
        self.language_label = QLabel()
        self.language_label.setObjectName("languageLabel")
        self.language_combo = QComboBox()
        self.language_combo.addItems(["Tiếng Việt", "English"])
        self.language_combo.currentIndexChanged.connect(self.change_language)

        main_layout.addWidget(self.title_label)
        main_layout.addWidget(self.upload_btn)
        main_layout.addWidget(self.language_label)
        main_layout.addWidget(self.language_combo)
        main_layout.addStretch()
        self.main_tab.setLayout(main_layout)

        # History tab
        history_layout = QVBoxLayout()
        self.history_table = QTableWidget()
        self.history_table.setColumnCount(4)
        self.history_table.setHorizontalHeaderLabels([
            self.translations[self.parent.current_language]["history_id"],
            self.translations[self.parent.current_language]["history_image"],
            self.translations[self.parent.current_language]["history_diagnosis"],
            self.translations[self.parent.current_language]["history_date"]
        ])
        self.history_table.horizontalHeader().setStretchLastSection(True)
        self.update_history_table()
        history_layout.addWidget(self.history_table)
        self.history_tab.setLayout(history_layout)

        self.tabs.addTab(self.main_tab, self.translations[self.parent.current_language]["main_title"])
        self.tabs.addTab(self.history_tab, self.translations[self.parent.current_language]["history_tab"])

        layout.addWidget(self.tabs)
        self.setLayout(layout)

        self.upload_btn.clicked.connect(self.upload_image)
        self.update_texts()

    def update_texts(self):
        self.title_label.setText(self.translations[self.parent.current_language]["main_title"])
        self.upload_btn.setText(self.translations[self.parent.current_language]["upload_btn"])
        self.language_label.setText(self.translations[self.parent.current_language]["language"])
        self.tabs.setTabText(0, self.translations[self.parent.current_language]["main_title"])
        self.tabs.setTabText(1, self.translations[self.parent.current_language]["history_tab"])
        self.history_table.setHorizontalHeaderLabels([
            self.translations[self.parent.current_language]["history_id"],
            self.translations[self.parent.current_language]["history_image"],
            self.translations[self.parent.current_language]["history_diagnosis"],
            self.translations[self.parent.current_language]["history_date"]
        ])

    def change_language(self):
        lang_map = {"Tiếng Việt": "vi", "English": "en"}
        self.parent.set_language(lang_map[self.language_combo.currentText()])

    def update_history_table(self):
        self.history_table.setRowCount(len(self.parent.history_data))
        for i, entry in enumerate(self.parent.history_data):
            self.history_table.setItem(i, 0, QTableWidgetItem(entry["id"]))
            self.history_table.setItem(i, 1, QTableWidgetItem(entry["image"]))
            self.history_table.setItem(i, 2, QTableWidgetItem(entry["diagnosis"]))
            self.history_table.setItem(i, 3, QTableWidgetItem(entry["date"]))
        self.history_table.resizeColumnsToContents()

    def upload_image(self):
        file_name, _ = QFileDialog.getOpenFileName(self, "Select Image", "", "Images (*.png *.jpg *.jpeg)")
        if file_name and os.path.exists(file_name):  # Kiểm tra file_name hợp lệ
            self.parent.show_upload_and_result_screen(image_path=file_name)
        else:
            self.logger.warning("No valid image selected or file does not exist")