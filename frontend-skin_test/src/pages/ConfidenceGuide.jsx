import React from 'react';
import { Link } from 'react-router-dom';
import ConfidenceIndicator from '../components/ConfidenceIndicator';

const ConfidenceGuide = () => {
  const confidenceExamples = [
    { confidence: 95, description: 'Model AI rất tự tin về kết quả chẩn đoán' },
    { confidence: 85, description: 'Model AI tự tin về kết quả chẩn đoán' },
    { confidence: 75, description: 'Model AI khá tự tin về kết quả chẩn đoán' },
    { confidence: 65, description: 'Model AI ít tự tin về kết quả chẩn đoán' },
    { confidence: 45, description: 'Model AI không tự tin về kết quả chẩn đoán' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
                <Link to="/" className="hover:text-indigo-600">Trang chủ</Link>
                <span>/</span>
                <span className="text-gray-900">Hướng dẫn độ Chắc Chắn</span>
              </nav>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                📊 Hướng dẫn về độ Chắc Chắn (Confidence)
              </h1>
              <p className="text-lg text-gray-600">
                Hiểu rõ về độ Chắc Chắn của kết quả chẩn đoán AI
              </p>
            </div>
            <div className="flex space-x-3">
              <Link
                to="/chan-doan"
                className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                Chẩn đoán
              </Link>
              <Link
                to="/"
                className="inline-flex items-center px-4 py-2 bg-white text-gray-700 font-medium rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Về trang chủ
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Giới thiệu */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            🎯 Độ Chắc Chắn là gì?
          </h2>
          <div className="prose prose-lg text-gray-700">
            <p className="mb-4">
              <strong>Độ Chắc Chắn (Confidence)</strong> là một chỉ số quan trọng cho biết mức độ tự tin của 
              model AI về kết quả chẩn đoán. Chỉ số này được tính toán dựa trên:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Độ tương đồng giữa ảnh đầu vào và dữ liệu training</li>
              <li>Độ rõ nét và chất lượng của ảnh</li>
              <li>Khả năng phân biệt giữa các loại bệnh</li>
              <li>Độ chính xác của model trên các trường hợp tương tự</li>
            </ul>
          </div>
        </div>

        {/* Thang đánh giá độ Chắc Chắn */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            📈 Thang đánh giá độ Chắc Chắn
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {confidenceExamples.map((example, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <ConfidenceIndicator confidence={example.confidence} showDetails={false} />
                <p className="text-sm text-gray-600 mt-3 text-center">
                  {example.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Cách đọc kết quả */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            🔍 Cách đọc và hiểu kết quả
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">✅ Độ Chắc Chắn cao (80-100%)</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Model AI rất tự tin về kết quả</li>
                <li>• Kết quả có thể tin tưởng</li>
                <li>• Vẫn cần tham khảo ý kiến bác sĩ</li>
                <li>• Phù hợp để sàng lọc ban đầu</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">⚠️ Độ Chắc Chắn trung bình (60-79%)</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Model AI khá tự tin về kết quả</li>
                <li>• Kết quả cần thận trọng</li>
                <li>• Nên tham khảo thêm ý kiến</li>
                <li>• Có thể cần xét nghiệm bổ sung</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">❌ Độ Chắc Chắn thấp (&lt;60%)</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Model AI không tự tin về kết quả</li>
                <li>• Kết quả không đáng Chắc Chắn</li>
                <li>• Bắt buộc phải tham khảo bác sĩ</li>
                <li>• Cần chẩn đoán y tế chuyên nghiệp</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">🚨 Trường hợp đặc biệt</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Ung thư da: Luôn cần xác nhận y tế</li>
                <li>• Bệnh hiếm gặp: Cần chuyên gia</li>
                <li>• Ảnh chất lượng thấp: Kết quả không chính xác</li>
                <li>• Trường hợp không rõ ràng: Cần thêm thông tin</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Yếu tố ảnh hưởng */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            🎛️ Yếu tố ảnh hưởng đến độ Chắc Chắn
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">📸 Chất lượng ảnh</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Độ phân giải cao → Độ Chắc Chắn cao</li>
                <li>• Ánh sáng đủ → Dễ phân tích</li>
                <li>• Góc chụp rõ ràng → Kết quả chính xác</li>
                <li>• Không bị mờ, nhiễu → Độ Chắc Chắn tốt</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">🔬 Đặc điểm bệnh</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Bệnh điển hình → Dễ nhận diện</li>
                <li>• Bệnh hiếm gặp → Khó phân tích</li>
                <li>• Giai đoạn rõ ràng → Độ Chắc Chắn cao</li>
                <li>• Triệu chứng không rõ → Độ Chắc Chắn thấp</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Khuyến nghị */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">
            💡 Lời khuyên quan trọng
          </h3>
          <div className="max-w-3xl mx-auto space-y-4">
            <p className="text-lg opacity-90">
              Độ Chắc Chắn chỉ là một chỉ số tham khảo, không thay thế được chẩn đoán y tế chuyên nghiệp.
            </p>
            <p className="text-lg opacity-90">
              Luôn tham khảo ý kiến bác sĩ chuyên khoa, đặc biệt khi độ Chắc Chắn thấp hoặc có dấu hiệu bất thường.
            </p>
            <div className="flex justify-center space-x-4 mt-6">
              <Link
                to="/chan-doan"
                className="inline-flex items-center px-6 py-3 bg-white text-indigo-600 font-bold rounded-lg hover:bg-gray-100 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                Thử chẩn đoán
              </Link>
              <Link
                to="/"
                className="inline-flex items-center px-6 py-3 bg-transparent text-white font-bold rounded-lg border-2 border-white hover:bg-white hover:text-indigo-600 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Về trang chủ
              </Link>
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

export default ConfidenceGuide;
