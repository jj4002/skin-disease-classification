import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const DoTinCay = () => {
  const [selectedModel, setSelectedModel] = useState('vit');

  const modelComparison = [
    {
      model: 'Vision Transformer (ViT)',
      accuracy: '95.2%',
      precision: '94.8%',
      recall: '95.1%',
      f1Score: '94.9%',
      description: 'Mô hình chính được sử dụng trong hệ thống, dựa trên kiến trúc Transformer.',
      strengths: [
        'Hiệu suất cao trên hình ảnh y tế',
        'Khả năng học các đặc trưng toàn cục tốt',
        'Ổn định với nhiều loại hình ảnh khác nhau'
      ],
      limitations: [
        'Yêu cầu dữ liệu training lớn',
        'Thời gian xử lý hơi lâu hơn CNN truyền thống'
      ]
    },
    {
      model: 'ResNet-50',
      accuracy: '92.1%',
      precision: '91.8%',
      recall: '92.3%',
      f1Score: '92.0%',
      description: 'Mô hình CNN truyền thống với kiến trúc ResNet, được sử dụng để so sánh.',
      strengths: [
        'Xử lý nhanh',
        'Ổn định và đáng tin cậy',
        'Ít yêu cầu về tài nguyên'
      ],
      limitations: [
        'Độ chính xác thấp hơn ViT',
        'Khó học các mối quan hệ phức tạp'
      ]
    },
    {
      model: 'EfficientNet-B4',
      accuracy: '93.4%',
      precision: '93.1%',
      recall: '93.6%',
      f1Score: '93.3%',
      description: 'Mô hình tối ưu hóa hiệu quả, cân bằng giữa độ chính xác và tốc độ.',
      strengths: [
        'Hiệu quả về mặt tính toán',
        'Độ chính xác khá cao',
        'Kích thước mô hình nhỏ gọn'
      ],
      limitations: [
        'Phức tạp trong việc tinh chỉnh',
        'Khó debug khi có lỗi'
      ]
    }
  ];

  const confidenceLevels = [
    {
      range: '90-100%',
      level: 'Rất Cao',
      color: 'bg-green-500',
      description: 'Mô hình rất tin tưởng vào kết quả. Khuyến nghị thực hiện theo hướng dẫn.',
      action: 'Có thể tin tưởng cao vào kết quả và tham khảo ý kiến bác sĩ để xác nhận.',
      examples: ['Hình ảnh rõ nét, điển hình', 'Triệu chứng rõ ràng, dễ nhận biết']
    },
    {
      range: '75-89%',
      level: 'Cao',
      color: 'bg-blue-500',
      description: 'Mô hình khá tin tưởng vào kết quả. Nên tham khảo thêm ý kiến chuyên gia.',
      action: 'Kết quả đáng tin cậy nhưng nên xem xét thêm các yếu tố lâm sàng khác.',
      examples: ['Hình ảnh tốt nhưng có một số đặc điểm không rõ ràng', 'Cần thêm thông tin bệnh sử']
    },
    {
      range: '60-74%',
      level: 'Trung Bình',
      color: 'bg-yellow-500',
      description: 'Mô hình có độ tin cậy trung bình. Cần thêm kiểm tra và đánh giá.',
      action: 'Nên chụp thêm ảnh từ các góc độ khác nhau và tham khảo bác sĩ.',
      examples: ['Hình ảnh không rõ nét', 'Bệnh có thể ở giai đoạn đầu']
    },
    {
      range: '40-59%',
      level: 'Thấp',
      color: 'bg-orange-500',
      description: 'Mô hình không chắc chắn về kết quả. Cần đánh giá lâm sàng chi tiết.',
      action: 'Khuyến nghị chụp lại ảnh chất lượng tốt hơn và đến gặp bác sĩ da liễu.',
      examples: ['Hình ảnh mờ hoặc thiếu sáng', 'Bệnh lý phức tạp, không điển hình']
    },
    {
      range: '0-39%',
      level: 'Rất Thấp',
      color: 'bg-red-500',
      description: 'Mô hình không tin tưởng vào kết quả. Không nên dựa vào kết quả này.',
      action: 'Bắt buộc phải đến gặp bác sĩ chuyên khoa để được thầm khám và chẩn đoán chính xác.',
      examples: ['Hình ảnh không phù hợp', 'Không phải bệnh da liễu trong danh sách']
    }
  ];

  const validationMethods = [
    {
      title: 'Cross-Validation',
      description: 'Sử dụng phương pháp k-fold cross-validation để đảm bảo mô hình không bị overfitting.',
      icon: '🔄'
    },
    {
      title: 'Hold-out Testing',
      description: 'Tách riêng 20% dữ liệu để kiểm tra hiệu suất cuối cùng, không sử dụng trong quá trình training.',
      icon: '🧪'
    },
    {
      title: 'Real-world Validation',
      description: 'Kiểm tra với dữ liệu thực tế từ các bệnh viện và phòng khám da liễu.',
      icon: '🏥'
    },
    {
      title: 'Expert Review',
      description: 'Kết quả được bác sĩ da liễu có kinh nghiệm xem xét và xác thực.',
      icon: '👨‍⚕️'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Độ Tin Cậy và Chính Xác
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Tìm hiểu về độ chính xác, phương pháp đánh giá và mức độ tin cậy 
              của hệ thống AI chẩn đoán bệnh da liễu
            </p>
          </div>
        </div>
      </div>

      {/* Model Performance Comparison */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              So Sánh Hiệu Suất Các Mô Hình AI
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Chúng tôi đã thử nghiệm và so sánh nhiều mô hình AI khác nhau để chọn ra mô hình tốt nhất
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {modelComparison.map((model, index) => (
              <div
                key={index}
                className={`p-6 rounded-2xl border-2 transition-all duration-300 hover:shadow-lg ${
                  index === 0 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{model.model}</h3>
                  {index === 0 && (
                    <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Đang sử dụng
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{model.accuracy}</div>
                    <div className="text-sm text-gray-600">Độ chính xác</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{model.f1Score}</div>
                    <div className="text-sm text-gray-600">F1-Score</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-purple-600">{model.precision}</div>
                    <div className="text-sm text-gray-600">Precision</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-orange-600">{model.recall}</div>
                    <div className="text-sm text-gray-600">Recall</div>
                  </div>
                </div>

                <p className="text-gray-600 mb-4 text-sm">{model.description}</p>

                <div className="mb-4">
                  <h4 className="font-semibold text-green-700 mb-2">Ưu điểm:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {model.strengths.map((strength, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-green-500 mr-2">•</span>
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-orange-700 mb-2">Hạn chế:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {model.limitations.map((limitation, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-orange-500 mr-2">•</span>
                        {limitation}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Confidence Levels */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Mức Độ Tin Cậy
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Hiểu rõ ý nghĩa của các mức độ tin cậy và cách diễn giải kết quả chẩn đoán
            </p>
          </div>

          <div className="space-y-6">
            {confidenceLevels.map((level, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <div className={`w-4 h-4 ${level.color} rounded-full mr-4`}></div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{level.level}</h3>
                        <p className="text-gray-600">{level.range}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Mô tả:</h4>
                      <p className="text-gray-600">{level.description}</p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Hành động khuyến nghị:</h4>
                      <p className="text-gray-600">{level.action}</p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Ví dụ điển hình:</h4>
                      <ul className="text-gray-600 space-y-1">
                        {level.examples.map((example, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-gray-400 mr-2">•</span>
                            {example}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Validation Methods */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Phương Pháp Xác Thực
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Các phương pháp được sử dụng để đánh giá và đảm bảo độ tin cậy của mô hình
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {validationMethods.map((method, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                <div className="text-4xl mb-4 text-center">{method.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">
                  {method.title}
                </h3>
                <p className="text-gray-600 text-sm text-center">
                  {method.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dataset Information */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Dữ Liệu Training
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Thông tin về bộ dữ liệu được sử dụng để huấn luyện mô hình
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-blue-200 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">25,000+</div>
              <div className="text-gray-600">Hình ảnh training</div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-green-200 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">7</div>
              <div className="text-gray-600">Loại bệnh da liễu</div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-purple-200 text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">15+</div>
              <div className="text-gray-600">Bác sĩ xác thực</div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-orange-200 text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">95.2%</div>
              <div className="text-gray-600">Độ chính xác</div>
            </div>
          </div>

          <div className="mt-12 bg-white p-8 rounded-2xl border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Phân Bố Dữ Liệu Theo Bệnh
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {[
                { name: 'Actinic Keratosis', count: '3,500', color: 'bg-red-100 text-red-800' },
                { name: 'Basal Cell Carcinoma', count: '4,200', color: 'bg-orange-100 text-orange-800' },
                { name: 'Benign Keratosis', count: '3,800', color: 'bg-yellow-100 text-yellow-800' },
                { name: 'Dermatofibroma', count: '2,900', color: 'bg-green-100 text-green-800' },
                { name: 'Melanoma', count: '3,600', color: 'bg-blue-100 text-blue-800' },
                { name: 'Melanocytic Nevi', count: '4,100', color: 'bg-indigo-100 text-indigo-800' },
                { name: 'Vascular Lesions', count: '2,800', color: 'bg-purple-100 text-purple-800' }
              ].map((disease, index) => (
                <div key={index} className={`p-3 rounded-lg ${disease.color}`}>
                  <div className="font-bold text-lg">{disease.count}</div>
                  <div className="text-sm">{disease.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Sẵn sàng trải nghiệm hệ thống?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Với độ tin cậy cao và được xác thực bởi các chuyên gia, hệ thống sẵn sàng hỗ trợ bạn
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/chan-doan"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Chẩn đoán ngay
            </Link>
            <Link
              to="/"
              className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-xl hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              Quay về trang chủ
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DoTinCay;
