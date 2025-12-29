#!/bin/bash

echo "🚀 Khởi động Skin Disease AI API Server..."
echo "=========================================="

# Kiểm tra Python environment
if ! command -v python3 &> /dev/null; then
    echo "❌ Python3 không được tìm thấy. Vui lòng cài đặt Python 3.8+"
    exit 1
fi

# Kiểm tra pip
if ! command -v pip3 &> /dev/null; then
    echo "❌ pip3 không được tìm thấy. Vui lòng cài đặt pip"
    exit 1
fi

# Cài đặt dependencies
echo "📦 Đang cài đặt dependencies..."
pip3 install -r requirements.txt

# Kiểm tra file model
if [ ! -f "src/model/best_vit_small_384_marcoF1.pth" ]; then
    echo "⚠️  Cảnh báo: File model AI không được tìm thấy!"
    echo "   Đường dẫn: src/model/best_vit_small_384_marcoF1.pth"
    echo "   Vui lòng đảm bảo file model đã được đặt đúng vị trí"
fi

# Tạo thư mục upload nếu chưa có
mkdir -p images/upload

# Khởi động server
echo "🌐 Khởi động API server tại http://localhost:8000"
echo "📁 Upload folder: $(pwd)/images/upload"
echo "=========================================="
echo "Để dừng server, nhấn Ctrl+C"
echo ""

python3 api_server.py
