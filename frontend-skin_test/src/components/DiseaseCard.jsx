import React from 'react';
import { Link } from 'react-router-dom';

const DiseaseCard = ({ disease }) => {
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
    <Link 
      to={`/benh/${disease.id}`}
      className="group block"
    >
      <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105 border border-gray-200">
        {/* Hình ảnh */}
        <div className="relative h-48 overflow-hidden">
          {disease.imageUrl ? (
            <img
              src={disease.imageUrl}
              alt={disease.name}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="h-48 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-white/80 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-sm text-gray-600 font-medium">Hình ảnh mẫu</p>
              </div>
            </div>
          )}

          {/* Overlay với thông tin tóm tắt khi hover */}
          <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
            <div className="text-center text-white">
              <h4 className="font-semibold text-lg mb-2">{disease.name}</h4>
              <p className="text-sm leading-relaxed">{disease.shortDescription}</p>
              <div className="mt-3">
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getRiskLevelColor(disease.riskLevel)}`}>
                  {disease.riskLevel}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Nội dung */}
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-bold text-gray-900 text-lg group-hover:text-indigo-600 transition-colors">
              {disease.name}
            </h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskLevelColor(disease.riskLevel)}`}>
              {disease.riskLevel}
            </span>
          </div>
          
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {disease.shortDescription}
          </p>
          
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500 font-medium">
              {disease.englishName}
            </span>
            <div className="flex items-center text-indigo-600 group-hover:text-indigo-700 transition-colors">
              <span className="text-sm font-medium">Xem chi tiết</span>
              <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default DiseaseCard;
