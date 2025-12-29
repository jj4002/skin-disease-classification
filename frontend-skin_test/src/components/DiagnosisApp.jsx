import React, { useState } from 'react';
import ImageUpload from './ImageUpload';
import Button from './Button';
import ResultCard from './ResultCard';
import ImageGallery from './ImageGallery';
import { useDiagnosis } from '../hooks/useDiagnosis';

const DiagnosisApp = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const { isLoading, result, error, diagnoseImage, resetDiagnosis } = useDiagnosis();

  const handleImageSelect = (image) => {
    setSelectedImage(image);
    resetDiagnosis();
  };

  const handleDiagnose = async () => {
    if (selectedImage) {
      await diagnoseImage(selectedImage);
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    resetDiagnosis();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              🩺 AI Chẩn Đoán Bệnh Da Liễu
            </h1>
            <p className="text-lg text-gray-600">
              Sử dụng trí tuệ nhân tạo để phân tích và chẩn đoán các bệnh da liễu
            </p>
            <div className="mt-2 inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              Tự động chọn model tốt nhất
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Upload and Diagnosis */}
          <div className="space-y-6">
            {/* Image Upload Section */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                📸 Tải lên hình ảnh để chẩn đoán
              </h2>
              <ImageUpload 
                onImageSelect={handleImageSelect}
                className="mb-4"
              />
              
              {selectedImage && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-blue-900">{selectedImage.name}</p>
                        <p className="text-sm text-blue-700">
                          {(selectedImage.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleReset}
                      className="text-blue-600 border-blue-600 hover:bg-blue-50"
                    >
                      Thay đổi
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Diagnosis Button */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="text-center">
                <Button
                  variant="primary"
                  size="xl"
                  onClick={handleDiagnose}
                  disabled={!selectedImage || isLoading}
                  loading={isLoading}
                  className="w-full"
                >
                  {isLoading ? 'Đang chẩn đoán...' : '🔬 Bắt đầu chẩn đoán'}
                </Button>
                
                {error && (
                  <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-800 text-sm">{error}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Result Section */}
            {result && (
              <ResultCard result={result} />
            )}
          </div>

          {/* Right Column - Image Gallery */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <ImageGallery onImageSelect={handleImageSelect} />
            </div>
          </div>
        </div>

        {/* Information Section */}
        <div className="mt-12 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            ℹ️ Thông tin về hệ thống
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">AI Model Thông Minh</h4>
              <p className="text-sm text-gray-600">
                Tự động chọn model có độ chắc chắn cao nhất từ 3 model: ViT, EfficientNet-B4, và EfficientNet-B4 V2
              </p>
            </div>
            
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Độ chính xác cao</h4>
              <p className="text-sm text-gray-600">
                So sánh kết quả từ 3 model để đảm bảo độ chính xác tối ưu
              </p>
            </div>
            
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Khuyến cáo thông minh</h4>
              <p className="text-sm text-gray-600">
                Tự động khuyến cáo đi bệnh viện khi độ chắc chắn dưới 75%
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-300">
            © 2024 AI Chẩn Đoán Bệnh Da Liễu. Được phát triển với React, Vite và Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default DiagnosisApp;