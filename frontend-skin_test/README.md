# 🩺 AI Chẩn Đoán Bệnh Da Liễu

Ứng dụng web sử dụng trí tuệ nhân tạo để phân tích và chẩn đoán các bệnh da liễu thông qua hình ảnh.

## ✨ Tính năng chính

- **Upload hình ảnh**: Hỗ trợ kéo thả và chọn file ảnh
- **Chẩn đoán AI**: Sử dụng mô hình Vision Transformer (ViT) 
- **Kết quả chi tiết**: Hiển thị bệnh, độ Chắc Chắn và khuyến nghị
- **Thư viện ảnh mẫu**: 7 loại bệnh da liễu phổ biến
- **Giao diện responsive**: Tối ưu cho mọi thiết bị
- **Kiến trúc scalable**: Components có thể tái sử dụng

## 🚀 Công nghệ sử dụng

- **Frontend**: React 19 + Vite
- **Styling**: Tailwind CSS 4
- **State Management**: React Hooks
- **AI Model**: best_vit_small_384_marcoF1.pth

## 📁 Cấu trúc project

```
src/
├── components/          # React components
│   ├── Button.jsx      # Component button có thể tái sử dụng
│   ├── ImageUpload.jsx # Component upload ảnh
│   ├── ResultCard.jsx  # Component hiển thị kết quả
│   ├── ImageGallery.jsx# Component gallery ảnh mẫu
│   └── DiagnosisApp.jsx# Component chính
├── hooks/              # Custom hooks
│   └── useDiagnosis.js # Hook xử lý logic chẩn đoán
├── utils/              # Utility functions
├── assets/             # Static assets
└── index.css           # Global styles
```

## 🛠️ Cài đặt và chạy

1. **Clone project**:
```bash
git clone <repository-url>
cd frontend-skin_test
```

2. **Cài đặt dependencies**:
```bash
npm install
```

3. **Chạy development server**:
```bash
npm run dev
```

4. **Build production**:
```bash
npm run build
```

## 🎯 Cách sử dụng

1. **Mở ứng dụng**: Truy cập `http://localhost:5173`
2. **Upload ảnh**: Kéo thả hoặc click để chọn ảnh cần chẩn đoán
3. **Chẩn đoán**: Click nút "Bắt đầu chẩn đoán"
4. **Xem kết quả**: Kết quả sẽ hiển thị với độ Chắc Chắn và khuyến nghị
5. **Tham khảo**: Xem 7 ảnh mẫu bệnh da liễu phổ biến

## 🔧 Tích hợp AI Model

Để tích hợp với model thực tế `best_vit_small_384_marcoF1.pth`:

1. Cập nhật `src/hooks/useDiagnosis.js`
2. Thay thế mock function bằng API call thực tế
3. Xử lý response từ model AI

## 📱 Responsive Design

- **Mobile**: 1 cột layout
- **Tablet**: 2 cột layout
- **Desktop**: 2 cột với gallery bên phải

## 🎨 Design System

- **Colors**: Blue gradient theme
- **Typography**: Inter font family
- **Spacing**: Consistent 4px grid system
- **Shadows**: Subtle elevation system
- **Animations**: Smooth transitions và hover effects

## 📋 Các bệnh da liễu được hỗ trợ

1. Bệnh chàm (Eczema)
2. Bệnh vẩy nến (Psoriasis)
3. Mụn trứng cá (Acne)
4. Nấm da (Ringworm)
5. Viêm da tiếp xúc
6. Bệnh rosacea
7. Bệnh bạch biến (Vitiligo)

## ⚠️ Lưu ý quan trọng

- Kết quả chẩn đoán chỉ mang tính chất tham khảo
- Luôn tham khảo ý kiến bác sĩ chuyên khoa
- Không sử dụng để tự điều trị

## 🤝 Đóng góp

1. Fork project
2. Tạo feature branch
3. Commit changes
4. Push to branch
5. Tạo Pull Request

## 📄 License

MIT License - xem file LICENSE để biết thêm chi tiết.

## 📞 Liên hệ

- **Email**: [your-email@example.com]
- **GitHub**: [your-github-username]

---

**Made with ❤️ using React, Vite & Tailwind CSS**
