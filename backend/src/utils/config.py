import os

class Config:
    # Thư mục gốc của backend (2 cấp lên từ config.py: utils -> src -> backend)
    BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

    # Hugging Face repo chứa model weights
    # Dùng: python download_models.py để tải về
    HF_REPO_ID = "jamus0702/skin-disease-classification"

    # Thư mục chứa model weights (.pth) — tách biệt khỏi code
    WEIGHTS_DIR = os.path.join(BASE_DIR, 'weights')

    # Thư mục upload ảnh người dùng
    UPLOAD_DIR = os.path.join(BASE_DIR, 'uploads')

    # Đường dẫn từng file model
    MODEL_PATH              = os.path.join(WEIGHTS_DIR, 'last_vit_small.pth')
    EFFICIENTNET_MODEL_PATH = os.path.join(WEIGHTS_DIR, 'last_effnetb4.pth')
    VIT_NEW_MODEL_PATH      = os.path.join(WEIGHTS_DIR, 'best_vit_small_384_marcoF1(2).pth')
    EFFICIENTNET_NEW_MODEL_PATH = os.path.join(WEIGHTS_DIR, 'last_effnetb4_main.pth')
