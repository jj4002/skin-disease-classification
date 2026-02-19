// Cấu hình API cho Skin Disease Web App
export const API_CONFIG = {
  // Base URL của backend API
  BASE_URL: 'http://localhost:8000',
  
  // Các endpoint API
  ENDPOINTS: {
    DIAGNOSE: '/api/diagnose',
    COMPARE: '/api/diagnose/compare',
    UPLOAD: '/api/upload',
    HEALTH: '/api/health',
    MODELS: '/api/models',
    HISTORY: '/api/history'
  },
  
  // Cấu hình timeout
  TIMEOUT: 30000, // 30 giây
  
  // Cấu hình upload
  MAX_FILE_SIZE: 16 * 1024 * 1024, // 16MB
  ALLOWED_FILE_TYPES: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/bmp'],
  
  // Headers mặc định
  DEFAULT_HEADERS: {
    'Accept': 'application/json',
  }
};

// Hàm tạo URL đầy đủ
export const createApiUrl = (endpoint) => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

// Hàm kiểm tra kết nối API
export const checkApiHealth = async () => {
  try {
    const response = await fetch(createApiUrl(API_CONFIG.ENDPOINTS.HEALTH), {
      method: 'GET',
      headers: API_CONFIG.DEFAULT_HEADERS,
    });
    
    if (response.ok) {
      const data = await response.json();
      return {
        isHealthy: true,
        message: data.message,
        modelLoaded: data.model_loaded
      };
    } else {
      return {
        isHealthy: false,
        message: 'API không phản hồi',
        modelLoaded: false
      };
    }
  } catch (error) {
    return {
      isHealthy: false,
      message: `Lỗi kết nối: ${error.message}`,
      modelLoaded: false
    };
  }
};
