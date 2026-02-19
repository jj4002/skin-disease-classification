// Cấu hình chung cho ứng dụng
export const APP_CONFIG = {
  // Thông tin ứng dụng
  APP_NAME: 'AI Chẩn Đoán Bệnh Da Liễu',
  APP_VERSION: '1.0.0',
  
  // Cấu hình development
  DEV: {
    API_BASE_URL: 'http://localhost:8000',
    DEBUG: true,
  },
  
  // Cấu hình production
  PROD: {
    API_BASE_URL: 'https://your-production-domain.com', // Thay đổi khi deploy
    DEBUG: false,
  },
  
  // Lấy cấu hình hiện tại
  get current() {
    return import.meta.env.DEV ? this.DEV : this.PROD;
  },
  
  // Lấy API base URL
  get API_BASE_URL() {
    return this.current.API_BASE_URL;
  },
  
  // Kiểm tra có phải development mode không
  get isDevelopment() {
    return import.meta.env.DEV;
  }
};

// Export default config
export default APP_CONFIG;
