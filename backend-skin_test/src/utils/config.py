import os

class Config:
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))
    
    # Database configuration
    DB_CONFIG = {
        'host': 'localhost',
        'user': 'root',
        'password': '291192',
        'database': 'derma_app'
    }
    
    # AI Model configuration
    # Vision Transformer Model
    MODEL_PATH = os.path.join(BASE_DIR, '../model/last_vit_small.pth')
    
    # EfficientNet Model
    EFFICIENTNET_MODEL_PATH = os.path.join(BASE_DIR, '../model/last_effnetb4.pth')
    
    # New ViT Model
    VIT_NEW_MODEL_PATH = os.path.join(BASE_DIR, '../model/best_vit_small_384_marcoF1(2).pth')
    
    # New EfficientNet Model
    EFFICIENTNET_NEW_MODEL_PATH = os.path.join(BASE_DIR, '../model/last_effnetb4_main.pth')
    # Language
    DEFAULT_LANGUAGE = 'vi'
    
    # Window size
    WINDOW_WIDTH = 0.8  # 80% màn hình
    WINDOW_HEIGHT = 0.8