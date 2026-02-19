import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getDiseaseById } from '../data/diseases';

const DiseaseDetail = () => {
  const { id } = useParams();
  const disease = getDiseaseById(id);

  if (!disease) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Không tìm thấy bệnh</h1>
          <Link
            to="/"
            className="inline-flex items-center px-4 py-2 bg-indigo-600 text-black rounded-lg hover:bg-indigo-700"
          >
            Quay về trang chủ
          </Link>
        </div>
      </div>
    );
  }

  const getRiskLevelColor = (riskLevel) => {
    switch (riskLevel) {
      case 'Rất cao':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Cao':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Trung bình':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Thấp':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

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
                <Link to="/" className="hover:text-indigo-600">Bệnh da liễu</Link>
                <span>/</span>
                <span className="text-gray-900">{disease.name}</span>
              </nav>
              <h1 className="text-3xl font-bold text-gray-900">{disease.name}</h1>
              <p className="text-lg text-gray-600">{disease.englishName}</p>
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
                Quay lại
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Thông tin chính */}
          <div className="lg:col-span-2 space-y-6">
            {/* Mô tả bệnh */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">📋 Mô tả bệnh</h2>
              <p className="text-gray-700 leading-relaxed">{disease.fullDescription}</p>
            </div>

            {/* Triệu chứng */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">🚨 Triệu chứng</h2>
              <ul className="space-y-2">
                {disease.symptoms.map((symptom, index) => (
                  <li key={index} className="flex items-start">
                    <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-gray-700">{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Điều trị */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">💊 Phương pháp điều trị</h2>
              <ul className="space-y-2">
                {disease.treatment.map((method, index) => (
                  <li key={index} className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-gray-700">{method}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Phòng ngừa */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">🛡️ Phòng ngừa</h2>
              <ul className="space-y-2">
                {disease.prevention.map((method, index) => (
                  <li key={index} className="flex items-start">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-gray-700">{method}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column - Thông tin phụ */}
          <div className="space-y-6">
            {/* Thông tin tổng quan */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">ℹ️ Thông tin tổng quan</h3>
              <div className="space-y-4">
                <div>
                  <span className="text-sm font-medium text-gray-500">Mức độ nguy hiểm:</span>
                  <div className="mt-1">
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getRiskLevelColor(disease.riskLevel)}`}>
                      {disease.riskLevel}
                    </span>
                  </div>
                </div>
                
                <div>
                  <span className="text-sm font-medium text-gray-500">Tên tiếng Anh:</span>
                  <p className="mt-1 text-gray-900 font-medium">{disease.englishName}</p>
                </div>

                <div>
                  <span className="text-sm font-medium text-gray-500">Mã bệnh:</span>
                  <p className="mt-1 text-gray-900 font-mono bg-gray-100 px-2 py-1 rounded">{disease.id}</p>
                </div>
              </div>
            </div>

            {/* Hình ảnh mẫu */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">🖼️ Hình ảnh mẫu</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {disease.sampleImages.map((image, index) => (
                  <div key={index} className="overflow-hidden rounded-lg border border-gray-200">
                    <img
                      src={image}
                      alt={`${disease.name} - mẫu ${index + 1}`}
                      className="w-full h-40 object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Call to action */}
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl p-6 text-white text-center">
              <h3 className="text-lg font-bold mb-3">Cần chẩn đoán?</h3>
              <p className="text-sm opacity-90 mb-4">
                Upload ảnh để nhận kết quả chẩn đoán chính xác
              </p>
              <Link
                to="/chan-doan"
                className="inline-flex items-center px-4 py-2 bg-white text-indigo-600 font-medium rounded-lg hover:bg-gray-100 transition-colors w-full justify-center"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Chẩn đoán ngay
              </Link>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-12 flex justify-between">
          <Link
            to="/"
            className="inline-flex items-center px-4 py-2 bg-gray-600 text-black font-medium rounded-lg hover:bg-gray-700 transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Quay về trang chủ
          </Link>
          
          <Link
            to="/chan-doan"
            className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Chẩn đoán bệnh
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default DiseaseDetail;
