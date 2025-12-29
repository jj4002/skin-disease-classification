import mysql.connector
from mysql.connector import Error
from src.utils.config import Config
from src.utils.logger import setup_logger
import bcrypt
from datetime import datetime
from werkzeug.security import generate_password_hash, check_password_hash

class DatabaseManager:
    def __init__(self):
        self.logger = setup_logger()
        self.connection = None
        self.connect()

    def connect(self):
        try:
            self.connection = mysql.connector.connect(**Config.DB_CONFIG)
            if self.connection.is_connected():
                self.logger.info("Connected to MySQL database")
        except Error as e:
            self.logger.error(f"Error connecting to MySQL: {e}")

    def close(self):
        if self.connection and self.connection.is_connected():
            self.connection.close()
            self.logger.info("MySQL connection closed")

    def insert_user(self, name, birthday, medical_history, phone, email, password):
        try:
            cursor = self.connection.cursor()
            # Hash password using bcrypt
            hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
            
            # Insert into users
            query_users = """
                INSERT INTO users (name, birthday, medical_history, phone, email)
                VALUES (%s, %s, %s, %s, %s)
            """
            cursor.execute(query_users, (name, birthday, medical_history, phone, email))
            user_id = cursor.lastrowid
            
            # Insert into account with hashed password
            query_account = """
                INSERT INTO account (password, user_id)
                VALUES (%s, %s)
            """
            cursor.execute(query_account, (hashed_password, user_id))
            
            self.connection.commit()
            self.logger.info(f"User {email} registered successfully")
            return user_id
        except Error as e:
            self.logger.error(f"Error inserting user: {e}")
            self.connection.rollback()
            return None
        finally:
            cursor.close()

    def verify_user(self, email, password):
        try:
            cursor = self.connection.cursor()
            query = """
                SELECT u.*, a.password FROM users u
                JOIN account a ON u.id = a.user_id
                WHERE u.email = %s
            """
            cursor.execute(query, (email,))
            result = cursor.fetchone()
            if result and bcrypt.checkpw(password.encode('utf-8'), result[6].encode('utf-8')):  # result[6] là cột password
                return result
            return None
        except Error as e:
            self.logger.error(f"Error verifying user: {e}")
            return None
        finally:
            cursor.close()

    def insert_history(self, user_id, image_path, diagnosis, confidence, details, date):
        try:
            cursor = self.connection.cursor()
            query = """
                INSERT INTO history (user_id, image_path, diagnosis, confidence, details, date)
                VALUES (%s, %s, %s, %s, %s, %s)
            """
            cursor.execute(query, (user_id, image_path, diagnosis, confidence, details, date))
            self.connection.commit()
            self.logger.info(f"History entry added for user {user_id}")
            return True
        except Error as e:
            self.logger.error(f"Error inserting history: {e}")
            self.connection.rollback()
            return False
        finally:
            cursor.close()

    def get_history(self, user_id):
        try:
            cursor = self.connection.cursor()
            query = "SELECT id, image_path, diagnosis, date FROM history WHERE user_id = %s"
            cursor.execute(query, (user_id,))
            return cursor.fetchall()
        except Error as e:
            self.logger.error(f"Error fetching history: {e}")
            return []
        finally:
            cursor.close()

    def insert_medical_history(self, user_id, diagnosis, danger):
        try:
            cursor = self.connection.cursor()
            # Insert into medical_history if not exists
            query_mh = """
                INSERT IGNORE INTO medical_history (diagnosis, danger)
                VALUES (%s, %s)
            """
            cursor.execute(query_mh, (diagnosis, danger))
            medical_history_id = cursor.lastrowid if cursor.rowcount == 0 else (
                cursor.execute("SELECT id FROM medical_history WHERE diagnosis = %s", (diagnosis,)).fetchone()[0]
            )

            # Insert into user_history
            query_uh = """
                INSERT INTO user_history (user_id, medical_history_id)
                VALUES (%s, %s)
            """
            cursor.execute(query_uh, (user_id, medical_history_id))
            self.connection.commit()
            self.logger.info(f"Medical history added for user {user_id}")
            return True
        except Error as e:
            self.logger.error(f"Error inserting medical history: {e}")
            self.connection.rollback()
            return False
        finally:
            cursor.close()

    def create_user(self, username, email, password):
        """Tạo user mới"""
        try:
            cursor = self.connection.cursor()
            
            # Kiểm tra username và email đã tồn tại chưa
            cursor.execute("SELECT id FROM users WHERE username = %s OR email = %s", (username, email))
            if cursor.fetchone():
                return False, "Username hoặc email đã tồn tại"
            
            # Tạo user mới
            user = User(username=username, email=email)
            user.set_password(password)
            
            cursor.execute(
                "INSERT INTO users (username, email, password_hash, created_at) VALUES (%s, %s, %s, %s)",
                (user.username, user.email, user.password_hash, user.created_at)
            )
            
            self.connection.commit()
            user.id = cursor.lastrowid
            
            return True, user.to_dict()
            
        except Exception as e:
            self.connection.rollback()
            return False, f"Lỗi khi tạo user: {str(e)}"

    def authenticate_user(self, username, password):
        """Xác thực user"""
        try:
            cursor = self.connection.cursor(dictionary=True)
            cursor.execute("SELECT * FROM users WHERE username = %s", (username,))
            user_data = cursor.fetchone()
            
            if user_data and check_password_hash(user_data['password_hash'], password):
                user = User(
                    id=user_data['id'],
                    username=user_data['username'],
                    email=user_data['email'],
                    password_hash=user_data['password_hash'],
                    created_at=user_data['created_at']
                )
                return True, user.to_dict()
            
            return False, "Username hoặc password không đúng"
            
        except Exception as e:
            return False, f"Lỗi khi xác thực: {str(e)}"

    def get_user_by_id(self, user_id):
        """Lấy thông tin user theo ID"""
        try:
            cursor = self.connection.cursor(dictionary=True)
            cursor.execute("SELECT * FROM users WHERE id = %s", (user_id,))
            user_data = cursor.fetchone()
            
            if user_data:
                user = User(
                    id=user_data['id'],
                    username=user_data['username'],
                    email=user_data['email'],
                    password_hash=user_data['password_hash'],
                    created_at=user_data['created_at']
                )
                return True, user.to_dict()
            
            return False, "Không tìm thấy user"
            
        except Exception as e:
            return False, f"Lỗi khi lấy thông tin user: {str(e)}"