# 🩺 Skin Disease Web - AI Chẩn Đoán Bệnh Da Liễu

Ứng dụng web sử dụng AI để chẩn đoán các bệnh da liễu dựa trên hình ảnh.

## 🚀 Cách khởi động Project

### 1. Khởi động Backend API

```bash
cd backend

# Cài đặt dependencies
pip install -r requirements.txt

# Khởi động API server
python api_server.py
```

API server sẽ chạy tại: `http://localhost:8000`

### 2. Khởi động Frontend

```bash
cd frontend

# Cài đặt dependencies
npm install

# Khởi động development server
npm run dev
```

Frontend sẽ chạy tại: `http://localhost:5173`

## 🔗 Kết nối Backend với Frontend

### API Endpoints

- `GET /api/health` - Kiểm tra trạng thái server và ensemble models và ensemble models
- `GET /api/models` - Lấy thông tin chi tiết về ensemble system
- `POST /api/diagnose` - Chẩn đoán ảnh bệnh da sử dụng ensemble AI
- `POST /api/upload` - Upload ảnh
- `GET /api/history/<user_id>` - Lấy lịch sử chẩn đoán
- `POST /api/auth/register` - Đăng ký user mới
- `POST /api/auth/login` - Đăng nhập user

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

- **Ensemble System**: 4 AI Models với Smart Voting
  - Vision Transformer (ViT) - `last_vit_small.pth`
  - EfficientNet-B4 - `last_effnetb4.pth`
  - Vision Transformer (ViT) V2 - `best_vit_small_384_marcoF1(2).pth`
  - EfficientNet-B4 Main - `last_effnetb4_main.pth`
- **Input**: Ảnh 384x384 pixels (ViT), 380x380 pixels (EfficientNet)
- **Voting Strategy**: Smart Voting with Confidence Weighting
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
    - Kiểm tra port 8000 có bị block không
    - Kiểm tra CORS configuration

2. **Model AI không load được**
   - Kiểm tra file model có đúng vị trí không
   - Kiểm tra dependencies đã cài đầy đủ chưa
   - Kiểm tra GPU/CUDA nếu có

### Logs

- Backend logs: `backend/logs/`
- API logs: Console output khi chạy `api_server.py`

## 📝 Ghi chú

- Kết quả chẩn đoán chỉ mang tính chất tham khảo
- Cần tham khảo ý kiến bác sĩ chuyên khoa
- Model được train trên dataset HAM10000
- Độ chính xác: ~95% trên test set


## 📄 License

MIT License - xem file LICENSE để biết thêm chi tiết.

---

**Lưu ý**: Đây là project demo, không nên sử dụng trong môi trường production y tế thực tế.
