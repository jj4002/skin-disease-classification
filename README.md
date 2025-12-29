# 🩺 Skin Disease Web - AI Chẩn Đoán Bệnh Da Liễu

Ứng dụng web sử dụng AI để chẩn đoán các bệnh da liễu dựa trên hình ảnh.

## 🏗️ Cấu trúc Project

```
skin_disease_web/
├── backend-skin_test/          # Backend Python + AI Model
│   ├── src/
│   │   ├── model/             # AI Model (ViT)
│   │   ├── database/          # Database management
│   │   └── utils/             # Utilities
│   ├── api_server.py          # Flask API Server
│   ├── requirements.txt       # Python dependencies
│   └── start_api.sh          # Script khởi động API
├── frontend-skin_test/         # Frontend React
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── hooks/            # Custom hooks
│   │   └── config/           # API configuration
│   └── package.json          # Node.js dependencies
└── README.md                  # Hướng dẫn này
```

## 🚀 Cách khởi động Project

### 1. Khởi động Backend API

```bash
cd backend-skin_test

# Cài đặt dependencies
pip3 install -r requirements.txt

# Khởi động API server
python3 api_server.py
# Hoặc sử dụng script
chmod +x start_api.sh
./start_api.sh
```

API server sẽ chạy tại: `http://localhost:8000`

### 2. Khởi động Frontend

```bash
cd frontend-skin_test

# Cài đặt dependencies
npm install

# Khởi động development server
npm run dev
```

Frontend sẽ chạy tại: `http://localhost:5173`

## 🔗 Kết nối Backend với Frontend

### API Endpoints

- `GET /api/health` - Kiểm tra trạng thái server
- `POST /api/diagnose` - Chẩn đoán ảnh bệnh da
- `POST /api/upload` - Upload ảnh
- `GET /api/history/<user_id>` - Lấy lịch sử chẩn đoán

### Cấu hình API

File `frontend-skin_test/src/config/api.js` chứa cấu hình API:

```javascript
export const API_CONFIG = {
  BASE_URL: 'http://localhost:8000',
  ENDPOINTS: {
    DIAGNOSE: '/api/diagnose',
    // ...
  }
};
```

## 🧠 AI Model

- **Model**: Vision Transformer (ViT) - `best_vit_small_384_marcoF1.pth`
- **Input**: Ảnh 384x384 pixels
- **Classes**: 7 loại bệnh da liễu
  - `akiec`: Bệnh sừng quang hóa
  - `bcc`: Ung thư tế bào đáy
  - `bkl`: Bệnh sừng lành tính
  - `df`: U sợi da
  - `mel`: Ung thư tế bào hắc tố ⚠️
  - `nv`: Nốt ruồi
  - `vasc`: Tổn thương mạch máu

## 📱 Tính năng

### Backend
- ✅ AI Model chẩn đoán bệnh da
- ✅ REST API endpoints
- ✅ Database lưu trữ lịch sử
- ✅ File upload management
- ✅ Logging system

### Frontend
- ✅ Upload ảnh drag & drop
- ✅ Hiển thị kết quả chẩn đoán
- ✅ Gallery ảnh mẫu
- ✅ Responsive design
- ✅ Error handling

## 🛠️ Công nghệ sử dụng

### Backend
- **Python 3.8+**
- **Flask** - Web framework
- **PyTorch** - AI framework
- **Vision Transformer** - AI model
- **MySQL** - Database
- **OpenCV** - Image processing

### Frontend
- **React 19** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Fetch API** - HTTP requests

## 🔧 Troubleshooting

### Lỗi thường gặp

1. **API không kết nối được**
   - Kiểm tra backend có đang chạy không
   - Kiểm tra port 5000 có bị block không
   - Kiểm tra CORS configuration

2. **Model AI không load được**
   - Kiểm tra file model có đúng vị trí không
   - Kiểm tra dependencies đã cài đầy đủ chưa
   - Kiểm tra GPU/CUDA nếu có

3. **Database connection error**
   - Kiểm tra MySQL service có đang chạy không
   - Kiểm tra thông tin kết nối database
   - Kiểm tra quyền truy cập database

### Logs

- Backend logs: `backend-skin_test/logs/`
- API logs: Console output khi chạy `api_server.py`

## 📝 Ghi chú

- Kết quả chẩn đoán chỉ mang tính chất tham khảo
- Cần tham khảo ý kiến bác sĩ chuyên khoa
- Model được train trên dataset HAM10000
- Độ chính xác: ~95% trên test set

## 🤝 Đóng góp

1. Fork project
2. Tạo feature branch
3. Commit changes
4. Push to branch
5. Tạo Pull Request

## 📄 License

MIT License - xem file LICENSE để biết thêm chi tiết.

---

**Lưu ý**: Đây là project demo, không nên sử dụng trong môi trường production y tế thực tế.
