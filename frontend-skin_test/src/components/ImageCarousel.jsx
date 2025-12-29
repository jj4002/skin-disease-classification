import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

// Import images from assets
import actinicKeratosisImg from '../assets/images/Actinic Keratosis.jpg';
import benignKeratosisImg from '../assets/images/Benign Keratosis.jpg';
import dermatomfibromaImg from '../assets/images/Dermatofibroma.jpg';
import melanomaImg from '../assets/images/Melanoma.jpg';
import melanocyticNeviImg from '../assets/images/Melanocytic Nevi.jpg';
import basalCellCarcinomaImg from '../assets/images/Superficial_basal_cell_carcinoma.jpg';
import vascularLesionsImg from '../assets/images/Vascular Lesions.jpg';

const ImageCarousel = ({ onImageSelect, className = "" }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const intervalRef = useRef(null);

  // Dữ liệu mẫu chuyên nghiệp cho các bệnh da liễu với hình ảnh y tế thực tế
  const sampleImages = [
    {
      id: 1,
      name: 'Actinic Keratosis (AK)',
      shortName: 'Bệnh sừng quang hóa',
      description: 'Tổn thương tiền ung thư do tia UV, thường xuất hiện ở vùng da bị phơi nắng nhiều. Cần theo dõi và điều trị sớm để tránh chuyển thành ung thư da.',
      imageUrl: actinicKeratosisImg,
      category: 'Tiền ung thư',
      severity: 'medium',
      prevalence: '15-20%',
      location: 'Mặt, cổ, tay',
      color: 'orange',
      riskLevel: 'Trung bình',
      treatment: 'Cần theo dõi định kỳ',
      code: 'akiec'
    },
    {
      id: 2,
      name: 'Basal Cell Carcinoma (BCC)',
      shortName: 'Ung thư tế bào đáy',
      description: 'Ung thư da phổ biến nhất, phát triển chậm và ít khi di căn xa. Tuy nhiên cần điều trị sớm để tránh tổn thương sâu vào các mô xung quanh.',
      imageUrl: basalCellCarcinomaImg,
      category: 'Ung thư da',
      severity: 'high',
      prevalence: '70-80%',
      location: 'Mặt, đầu, cổ',
      color: 'red',
      riskLevel: 'Cao',
      treatment: 'Cần phẫu thuật',
      code: 'bcc'
    },
    {
      id: 3,
      name: 'Benign Keratosis (BKL)',
      shortName: 'Bệnh sừng lành tính',
      description: 'Tổn thương da lành tính, không nguy hiểm nhưng có thể gây khó chịu về mặt thẩm mỹ. Thường xuất hiện ở người trung niên và cao tuổi.',
      imageUrl: benignKeratosisImg,
      category: 'Lành tính',
      severity: 'low',
      prevalence: '5-10%',
      location: 'Toàn thân',
      color: 'green',
      riskLevel: 'Thấp',
      treatment: 'Theo dõi thường xuyên',
      code: 'bkl'
    },
    {
      id: 4,
      name: 'Dermatofibroma (DF)',
      shortName: 'U sợi da',
      description: 'U sợi da lành tính, thường xuất hiện ở chân sau chấn thương nhỏ. Không nguy hiểm nhưng có thể gây khó chịu khi bị ma sát.',
      imageUrl: dermatomfibromaImg,
      category: 'U lành tính',
      severity: 'low',
      prevalence: '2-5%',
      location: 'Chân, cánh tay',
      color: 'blue',
      riskLevel: 'Thấp',
      treatment: 'Không cần điều trị',
      code: 'df'
    },
    {
      id: 5,
      name: 'Melanoma (MEL)',
      shortName: 'Ung thư hắc tố',
      description: 'Ung thư da nguy hiểm nhất, có thể di căn nhanh chóng nếu không điều trị sớm. Cần phát hiện và can thiệp y tế khẩn cấp.',
      imageUrl: melanomaImg,
      category: 'Ung thư nguy hiểm',
      severity: 'critical',
      prevalence: '1-2%',
      location: 'Toàn thân',
      color: 'purple',
      riskLevel: 'Rất cao',
      treatment: 'Khẩn cấp y tế',
      code: 'mel'
    },
    {
      id: 6,
      name: 'Melanocytic Nevi (NV)',
      shortName: 'Nốt ruồi',
      description: 'Nốt ruồi bình thường, cần theo dõi sự thay đổi về hình dạng, màu sắc và kích thước. Phần lớn đều lành tính.',
      imageUrl: melanocyticNeviImg,
      category: 'Lành tính',
      severity: 'low',
      prevalence: '85-90%',
      location: 'Toàn thân',
      color: 'gray',
      riskLevel: 'Thấp',
      treatment: 'Theo dõi định kỳ',
      code: 'nv'
    },
    {
      id: 7,
      name: 'Vascular Lesions (VASC)',
      shortName: 'Tổn thương mạch máu',
      description: 'Tổn thương mạch máu dưới da, bao gồm u máu và dị dạng mạch máu. Thường lành tính nhưng cần theo dõi.',
      imageUrl: vascularLesionsImg,
      category: 'Mạch máu',
      severity: 'medium',
      prevalence: '3-7%',
      location: 'Mặt, cổ',
      color: 'pink',
      riskLevel: 'Trung bình',
      treatment: 'Theo dõi thường xuyên',
      code: 'vasc'
    }
  ];

  // Auto-play carousel với tạm dừng khi hover
  useEffect(() => {
    if (isPlaying && !isHovered) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === sampleImages.length - 1 ? 0 : prevIndex + 1
        );
      }, 5000); // 5 giây mỗi slide
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isPlaying, isHovered, sampleImages.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? sampleImages.length - 1 : currentIndex - 1);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === sampleImages.length - 1 ? 0 : currentIndex + 1);
  };

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  const getSeverityColor = (severity) => {
    const colors = {
      low: 'bg-green-100 text-green-800 border-green-200',
      medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      high: 'bg-orange-100 text-orange-800 border-orange-200',
      critical: 'bg-red-100 text-red-800 border-red-200'
    };
    return colors[severity] || colors.low;
  };

  const getSeverityIcon = (severity) => {
    const icons = {
      low: '✅',
      medium: '⚠️',
      high: '🔶',
      critical: '🚨'
    };
    return icons[severity] || icons.low;
  };

  const currentImage = sampleImages[currentIndex];

  return (
    <div className={`${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-3xl font-bold text-gray-900 mb-3 flex items-center">
            📚 <span className="ml-3">Thư Viện Bệnh Da Liễu</span>
          </h3>
          <p className="text-lg text-gray-600 max-w-3xl">
            Tham khảo các loại bệnh da liễu phổ biến được hệ thống AI hỗ trợ chẩn đoán. 
            Hover vào carousel để tạm dừng và xem chi tiết từng bệnh.
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Play/Pause Button */}
          <button
            onClick={togglePlayback}
            className="group p-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-black rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110"
            title={isPlaying ? "Tạm dừng tự động chuyển" : "Phát tự động"}
          >
            {isPlaying ? (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
            )}
          </button>

          {/* Progress Indicator */}
          <div className="px-6 py-3 bg-white/90 backdrop-blur-sm rounded-full border border-gray-200 shadow-lg">
            <div className="flex items-center space-x-3">
              <span className="text-sm font-medium text-gray-700">Bệnh</span>
              <span className="text-lg font-bold text-blue-600">
                {currentIndex + 1}
              </span>
              <span className="text-sm text-gray-500">/</span>
              <span className="text-sm font-medium text-gray-700">
                {sampleImages.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Carousel */}
      <div 
        className="relative bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Navigation Arrows */}
        <button
          onClick={goToPrevious}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 p-4 bg-white/95 backdrop-blur-sm hover:bg-white text-gray-700 rounded-full shadow-xl transition-all duration-300 hover:scale-110 hover:shadow-2xl"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={goToNext}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 p-4 bg-white/95 backdrop-blur-sm hover:bg-white text-gray-700 rounded-full shadow-xl transition-all duration-300 hover:scale-110 hover:shadow-2xl"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px]">
          {/* Image Section */}
          <div className="relative overflow-hidden">
            <div className="aspect-w-4 aspect-h-3">
              <img
                src={currentImage.imageUrl}
                alt={currentImage.name}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            
            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            
            {/* Disease Code Badge */}
            <div className="absolute top-6 left-6">
              <span className="px-4 py-2 bg-white/95 backdrop-blur-sm rounded-full text-sm font-bold text-gray-900 border border-white/50 shadow-lg">
                {currentImage.code.toUpperCase()}
              </span>
            </div>

            {/* Severity Badge */}
            <div className="absolute top-6 right-6">
              <span className={`px-4 py-2 rounded-full text-sm font-bold border-2 backdrop-blur-sm ${getSeverityColor(currentImage.severity)}`}>
                {getSeverityIcon(currentImage.severity)} {currentImage.riskLevel}
              </span>
            </div>

            {/* Bottom Info */}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl">
                <h4 className="text-lg font-bold text-gray-900 mb-1">
                  {currentImage.shortName}
                </h4>
                <p className="text-sm text-gray-600">
                  {currentImage.category} • Tỷ lệ: {currentImage.prevalence}
                </p>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-8 lg:p-12 flex flex-col justify-center bg-gradient-to-br from-gray-50 to-white">
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                  {currentImage.category}
                </span>
              </div>
              
              <h4 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
                {currentImage.name}
              </h4>
              
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                {currentImage.description}
              </p>
            </div>

            {/* Medical Information Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                <div className="flex items-center mb-2">
                  <svg className="w-5 h-5 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-semibold text-blue-700">Tỷ lệ mắc bệnh</span>
                </div>
                <span className="text-xl font-bold text-blue-900">{currentImage.prevalence}</span>
              </div>

              <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                <div className="flex items-center mb-2">
                  <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-semibold text-green-700">Vị trí thường gặp</span>
                </div>
                <span className="text-lg font-bold text-green-900">{currentImage.location}</span>
              </div>

              <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
                <div className="flex items-center mb-2">
                  <svg className="w-5 h-5 text-purple-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-semibold text-purple-700">Mức độ nguy hiểm</span>
                </div>
                <span className="text-lg font-bold text-purple-900">{currentImage.riskLevel}</span>
              </div>

              <div className="p-4 bg-orange-50 rounded-xl border border-orange-100">
                <div className="flex items-center mb-2">
                  <svg className="w-5 h-5 text-orange-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"/>
                  </svg>
                  <span className="text-sm font-semibold text-orange-700">Phương pháp điều trị</span>
                </div>
                <span className="text-lg font-bold text-orange-900">{currentImage.treatment}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4">
   <Link
                to="/chan-doan"
                className="group inline-flex items-center px-8 py-4 bg-white text-blue-900 font-bold rounded-xl hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <svg className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                Chẩn đoán ngay
              </Link>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-gray-200">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-500 ease-out"
            style={{ width: `${((currentIndex + 1) / sampleImages.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Thumbnail Navigation */}
      <div className="mt-8">
        <div className="flex justify-center space-x-3 overflow-x-auto pb-4">
          {sampleImages.map((image, index) => (
            <button
              key={image.id}
              onClick={() => goToSlide(index)}
              className={`group relative flex-shrink-0 w-24 h-20 rounded-xl overflow-hidden border-3 transition-all duration-300 ${
                index === currentIndex 
                  ? 'border-blue-500 ring-4 ring-blue-200 scale-110 shadow-lg' 
                  : 'border-gray-200 hover:border-gray-300 hover:scale-105'
              }`}
            >
              <img
                src={image.imageUrl}
                alt={image.shortName}
                className="w-full h-full object-cover"
              />
              {index === currentIndex && (
                <div className="absolute inset-0 bg-blue-500/30 flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
              )}
              
              {/* Tooltip */}
              <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                <div className="bg-gray-900 text-black text-xs px-3 py-1 rounded-lg whitespace-nowrap">
                  {image.shortName}
                </div>
                <div className="w-2 h-2 bg-gray-900 transform rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2"></div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Statistics Summary */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl border border-blue-200">
          <div className="text-3xl font-bold text-blue-600 mb-2">7</div>
          <div className="text-sm font-medium text-gray-700">Loại bệnh hỗ trợ</div>
        </div>
        <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl border border-green-200">
          <div className="text-3xl font-bold text-green-600 mb-2">95%+</div>
          <div className="text-sm font-medium text-gray-700">Độ chính xác AI</div>
        </div>
        <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl border border-purple-200">
          <div className="text-3xl font-bold text-purple-600 mb-2">&lt;3s</div>
          <div className="text-sm font-medium text-gray-700">Thời gian chẩn đoán</div>
        </div>
        <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl border border-orange-200">
          <div className="text-3xl font-bold text-orange-600 mb-2">24/7</div>
          <div className="text-sm font-medium text-gray-700">Luôn sẵn sàng</div>
        </div>
      </div>

      {/* Medical Disclaimer */}
      <div className="mt-8 p-6 bg-amber-50 border border-amber-200 rounded-2xl">
        <div className="flex items-start">
          <svg className="w-7 h-7 text-amber-500 mr-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <div>
            <p className="text-amber-900 font-semibold mb-2">⚠️ Lưu ý: Y tế quan trọng</p>
            <p className="text-amber-800 text-sm leading-relaxed">
              Các hình ảnh và thông tin trong thư viện này chỉ mang tính chất tham khảo và giáo dục. 
              Kết quả chẩn đoán AI không thay thế ý kiến chuyên gia y tế. 
              Luôn tham khảo bác sĩ da liễu để có chẩn đoán và điều trị chính xác, đặc biệt đối với các tổn thương nghi ngờ.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageCarousel;
