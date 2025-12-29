import { useState, useCallback } from 'react';
import { createApiUrl, API_CONFIG } from '../config/api';
import { useHistory } from './useHistory';

export const useDiagnosis = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [ensembleInfo, setEnsembleInfo] = useState(null);
  
  // Hook để lưu lịch sử
  const { saveToHistory } = useHistory();

  // Fetch ensemble models information
  const fetchEnsembleInfo = useCallback(async () => {
    try {
      const response = await fetch(createApiUrl(API_CONFIG.ENDPOINTS.MODELS));
      if (response.ok) {
        const data = await response.json();
        setEnsembleInfo(data);
      }
    } catch (err) {
      console.error('Error fetching ensemble info:', err);
    }
  }, []);

  const diagnoseImage = useCallback(async (imageFile) => {
    if (!imageFile) {
      setError('Vui lòng chọn một hình ảnh');
      return;
    }

    // Kiểm tra kích thước file
    if (imageFile.size > API_CONFIG.MAX_FILE_SIZE) {
      setError(`File quá lớn. Kích thước tối đa: ${API_CONFIG.MAX_FILE_SIZE / (1024 * 1024)}MB`);
      return;
    }

    // Kiểm tra loại file
    if (!API_CONFIG.ALLOWED_FILE_TYPES.includes(imageFile.type)) {
      setError('Định dạng file không được hỗ trợ. Chỉ chấp nhận: JPG, PNG, GIF, BMP');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      // Tạo FormData để gửi file
      const formData = new FormData();
      formData.append('image', imageFile);
      
      // Gọi API chẩn đoán ensemble (4 models với voting thông minh)
      const response = await fetch(createApiUrl(API_CONFIG.ENDPOINTS.DIAGNOSE), {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Lỗi khi gọi API');
      }

      const data = await response.json();
      
      if (data.success) {
        // Format kết quả từ backend ensemble
        const formattedResult = formatEnsembleResult(data, imageFile.name);
        setResult(formattedResult);
        
        // Tự động lưu vào lịch sử
        saveToHistory(formattedResult);
      } else {
        throw new Error(data.error || 'Lỗi không xác định');
      }
      
    } catch (err) {
      setError(`Có lỗi xảy ra: ${err.message}`);
      console.error('Diagnosis error:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const diagnoseWithLegacyModel = useCallback(async (imageFile, modelType) => {
    if (!imageFile) {
      setError('Vui lòng chọn một hình ảnh');
      return;
    }

    if (!modelType) {
      setError('Vui lòng chọn model AI');
      return;
    }

    // Kiểm tra kích thước file
    if (imageFile.size > API_CONFIG.MAX_FILE_SIZE) {
      setError(`File quá lớn. Kích thước tối đa: ${API_CONFIG.MAX_FILE_SIZE / (1024 * 1024)}MB`);
      return;
    }

    // Kiểm tra loại file
    if (!API_CONFIG.ALLOWED_FILE_TYPES.includes(imageFile.type)) {
      setError('Định dạng file không được hỗ trợ. Chỉ chấp nhận: JPG, PNG, GIF, BMP');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      // Tạo FormData để gửi file
      const formData = new FormData();
      formData.append('image', imageFile);
      formData.append('model_type', modelType);
      
      // Gọi API chẩn đoán với model cụ thể (deprecated)
      const response = await fetch(createApiUrl('/api/diagnose/model'), {
        method: 'POST',
        body: formData,
      });

      if (response.status === 410) {
        setError('Chức năng chọn model đơn lẻ đã được thay thế bằng hệ thống ensemble thông minh. Vui lòng sử dụng chẩn đoán tự động.');
        return;
      }

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Lỗi khi gọi API');
      }

      const data = await response.json();
      
      if (data.success) {
        // Format kết quả từ backend
        const formattedResult = formatBackendResult(data.result, imageFile.name);
        
        // Thêm thông tin về model được chọn
        formattedResult.selectedByUser = true;
        formattedResult.selectedModel = modelType;
        
        setResult(formattedResult);
        
        // Tự động lưu vào lịch sử
        saveToHistory(formattedResult);
      } else {
        throw new Error(data.error || 'Lỗi không xác định');
      }
      
    } catch (err) {
      setError(`Có lỗi xảy ra: ${err.message}`);
      console.error('Diagnosis error:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const resetDiagnosis = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return {
    isLoading,
    result,
    error,
    ensembleInfo,
    diagnoseImage,
    diagnoseWithLegacyModel,
    resetDiagnosis,
    fetchEnsembleInfo
  };
};

// Hàm chuyển đổi kết quả từ backend ensemble sang format frontend
const formatEnsembleResult = (ensembleData, fileName) => {
  const result = ensembleData.result;
  
  // Mapping từ backend classes sang tên bệnh tiếng Việt
  const diseaseMapping = {
    'akiec': 'Bệnh sừng quang hóa (Actinic Keratosis)',
    'bcc': 'Ung thư tế bào đáy (Basal Cell Carcinoma)',
    'bkl': 'Bệnh sừng lành tính (Benign Keratosis)',
    'df': 'U sợi da (Dermatofibroma)',
    'mel': 'Ung thư tế bào hắc tố (Melanoma)',
    'nv': 'Nốt ruồi (Melanocytic Nevi)',
    'vasc': 'Tổn thương mạch máu (Vascular Lesions)'
  };

  const diseaseName = diseaseMapping[result.diagnosis] || result.diagnosis;
  
  // Tạo mô tả và khuyến nghị dựa trên loại bệnh
  const { description, recommendations } = getDiseaseInfo(result.diagnosis);
  
  const formattedResult = {
    disease: diseaseName,
    confidence: result.confidence,
    description: description,
    recommendations: recommendations,
    fileName: fileName,
    timestamp: new Date().toISOString(),
    isMalignant: result.is_malignant || false,
    details: result.details || '',
    
    // Truyền trực tiếp thông tin từ backend ensemble
    modelUsed: 'ensemble',
    winning_model_display: result.winning_model_display,
    voting_method: result.voting_method,
    models_count: result.models_count || ensembleData.total_models || 4,
    
    // Thông tin ensemble
    ensemble: {
      totalModels: result.models_count || ensembleData.total_models || 4,
      votingStrategy: result.voting_method || ensembleData.voting_strategy || 'smart_voting',
      recommendationStrength: ensembleData.recommendation_strength || 'medium',
      consensusLevel: ensembleData.consensus_level || 'majority',
      results: result.ensemble?.results || []
    },
    
    // Kết quả từng model - map từ backend format
    individualResults: result.individualResults || {},
    
    // Thông tin voting - map từ backend format  
    votingDetails: result.votingDetails || ensembleData.voting_details || {}
  };
  
  return formattedResult;
};

// Hàm chuyển đổi kết quả từ backend sang format frontend (legacy)
const formatBackendResult = (backendResult, fileName) => {
  // Mapping từ backend classes sang tên bệnh tiếng Việt
  const diseaseMapping = {
    'akiec': 'Bệnh sừng quang hóa (Actinic Keratosis)',
    'bcc': 'Ung thư tế bào đáy (Basal Cell Carcinoma)',
    'bkl': 'Bệnh sừng lành tính (Benign Keratosis)',
    'df': 'U sợi da (Dermatofibroma)',
    'mel': 'Ung thư tế bào hắc tố (Melanoma)',
    'nv': 'Nốt ruồi (Melanocytic Nevi)',
    'vasc': 'Tổn thương mạch máu (Vascular Lesions)'
  };

  const diseaseName = diseaseMapping[backendResult.diagnosis] || backendResult.diagnosis;
  
  // Tạo mô tả và khuyến nghị dựa trên loại bệnh
  const { description, recommendations } = getDiseaseInfo(backendResult.diagnosis);
  
  return {
    disease: diseaseName,
    confidence: backendResult.confidence,
    description: description,
    recommendations: recommendations,
    fileName: fileName,
    timestamp: new Date().toISOString(),
    modelUsed: backendResult.model_used || 'Unknown Model',
    modelType: backendResult.model_type || 'unknown',
    isMalignant: backendResult.is_malignant || false,
    details: backendResult.details || ''
  };
};

// Hàm cung cấp thông tin chi tiết về bệnh
const getDiseaseInfo = (diagnosis) => {
  const diseaseInfo = {
    'akiec': {
      description: 'Bệnh sừng quang hóa là tổn thương tiền ung thư, thường xuất hiện ở vùng da tiếp xúc nhiều với ánh nắng.',
      recommendations: [
        'Tránh tiếp xúc trực tiếp với ánh nắng mặt trời',
        'Sử dụng kem chống nắng SPF 30+',
        'Khám bác sĩ da liễu định kỳ',
        'Theo dõi sự thay đổi của tổn thương'
      ]
    },
    'bcc': {
      description: 'Ung thư tế bào đáy là loại ung thư da phổ biến nhất, phát triển chậm và hiếm khi di căn.',
      recommendations: [
        'Cần điều trị y tế ngay lập tức',
        'Phẫu thuật cắt bỏ là phương pháp chính',
        'Tránh tiếp xúc với ánh nắng',
        'Khám định kỳ sau điều trị'
      ]
    },
    'bkl': {
      description: 'Bệnh sừng lành tính là tổn thương da không nguy hiểm, thường xuất hiện ở người lớn tuổi.',
      recommendations: [
        'Không cần điều trị đặc biệt',
        'Giữ vệ sinh da sạch sẽ',
        'Tránh cào gãi vùng tổn thương',
        'Khám bác sĩ nếu có thay đổi bất thường'
      ]
    },
    'df': {
      description: 'U sợi da là khối u lành tính, thường xuất hiện ở chân và có thể gây ngứa.',
      recommendations: [
        'Không cần điều trị nếu không gây khó chịu',
        'Tránh cào gãi để ngăn ngừa nhiễm trùng',
        'Có thể phẫu thuật cắt bỏ nếu cần thiết',
        'Khám bác sĩ nếu có thay đổi kích thước'
      ]
    },
    'mel': {
      description: 'Ung thư tế bào hắc tố là loại ung thư da nguy hiểm nhất, có thể di căn nhanh chóng.',
      recommendations: [
        'CẦN ĐIỀU TRỊ Y TẾ KHẨN CẤP',
        'Không được trì hoãn việc khám bác sĩ',
        'Phẫu thuật cắt bỏ sớm là cần thiết',
        'Theo dõi chặt chẽ sau điều trị'
      ]
    },
    'nv': {
      description: 'Nốt ruồi là tổn thương da lành tính, thường có từ khi sinh hoặc xuất hiện trong cuộc sống.',
      recommendations: [
        'Theo dõi sự thay đổi của nốt ruồi',
        'Khám bác sĩ nếu có thay đổi bất thường',
        'Tránh tiếp xúc trực tiếp với ánh nắng',
        'Sử dụng kem chống nắng bảo vệ'
      ]
    },
    'vasc': {
      description: 'Tổn thương mạch máu bao gồm các bệnh lý liên quan đến mạch máu dưới da.',
      recommendations: [
        'Khám bác sĩ để xác định loại tổn thương',
        'Tránh va chạm mạnh vào vùng tổn thương',
        'Theo dõi sự thay đổi kích thước',
        'Điều trị theo chỉ định của bác sĩ'
      ]
    }
  };

  return diseaseInfo[diagnosis] || {
    description: 'Thông tin về bệnh này đang được cập nhật.',
    recommendations: ['Vui lòng tham khảo ý kiến bác sĩ chuyên khoa.']
  };
};

// Hàm helper để lấy tên bệnh
const getDiseaseName = (diagnosis) => {
  const diseaseMapping = {
    'akiec': 'Bệnh sừng quang hóa (Actinic Keratosis)',
    'bcc': 'Ung thư tế bào đáy (Basal Cell Carcinoma)',
    'bkl': 'Bệnh sừng lành tính (Benign Keratosis)',
    'df': 'U sợi da (Dermatofibroma)',
    'mel': 'Ung thư tế bào hắc tố (Melanoma)',
    'nv': 'Nốt ruồi (Melanocytic Nevi)',
    'vasc': 'Tổn thương mạch máu (Vascular Lesions)'
  };
  return diseaseMapping[diagnosis] || diagnosis;
};
