"""
download_models.py
==================
Script tải 4 model weights từ Hugging Face Hub về thư mục backend/weights/.

Cách dùng:
    cd d:/skin_disease_web/backend
    pip install huggingface_hub
    python download_models.py

Nếu đã có file rồi thì sẽ bỏ qua (không tải lại).
"""

import os
from huggingface_hub import hf_hub_download

# ─── Cấu hình ────────────────────────────────────────────────────────────────
REPO_ID = "jamus0702/skin-disease-classification"
LOCAL_DIR = os.path.join(os.path.dirname(__file__), "weights")

MODEL_FILES = [
    "last_vit_small.pth",                    # ViT-Small-384, 7 lớp
    "best_vit_small_384_marcoF1(2).pth",     # ViT-Small-384 V2, 6 lớp
    "last_effnetb4.pth",                     # EfficientNet-B4, 7 lớp
    "last_effnetb4_main.pth",                # EfficientNet-B4 Main, 6 lớp
]
# ─────────────────────────────────────────────────────────────────────────────


def download_models():
    os.makedirs(LOCAL_DIR, exist_ok=True)
    print(f"📦 Hugging Face repo : {REPO_ID}")
    print(f"📁 Local weights dir : {os.path.abspath(LOCAL_DIR)}")
    print("=" * 55)

    success, skipped, failed = [], [], []

    for filename in MODEL_FILES:
        dest = os.path.join(LOCAL_DIR, filename)

        # Bỏ qua nếu đã tồn tại
        if os.path.exists(dest):
            size_mb = os.path.getsize(dest) / (1024 ** 2)
            print(f"⏭️  Bỏ qua (đã có): {filename}  [{size_mb:.1f} MB]")
            skipped.append(filename)
            continue

        try:
            print(f"⬇️  Đang tải: {filename} ...")
            hf_hub_download(
                repo_id=REPO_ID,
                filename=filename,
                local_dir=LOCAL_DIR,
                local_dir_use_symlinks=False,
            )
            size_mb = os.path.getsize(dest) / (1024 ** 2)
            print(f"✅ Xong: {filename}  [{size_mb:.1f} MB]")
            success.append(filename)
        except Exception as e:
            print(f"❌ Lỗi khi tải {filename}: {e}")
            failed.append(filename)

    # Tóm tắt
    print("\n" + "=" * 55)
    print(f"✅ Tải thành công : {len(success)} file(s)")
    print(f"⏭️  Bỏ qua (đã có): {len(skipped)} file(s)")
    if failed:
        print(f"❌ Thất bại       : {len(failed)} file(s) — {failed}")
        print("\n⚠️  Kiểm tra lại REPO_ID hoặc kết nối mạng.")
        return False

    print("\n🚀 Tất cả model đã sẵn sàng. Chạy: python api_server.py")
    return True


if __name__ == "__main__":
    download_models()
