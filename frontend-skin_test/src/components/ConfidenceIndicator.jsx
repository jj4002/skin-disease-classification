import React from 'react';

const ConfidenceIndicator = ({ confidence, isMalignant }) => {
  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return 'text-green-600';
    if (confidence >= 80) return 'text-green-500';
    if (confidence >= 70) return 'text-yellow-600';
    if (confidence >= 60) return 'text-orange-500';
    return 'text-red-600';
  };

  const getConfidenceBarColor = (confidence) => {
    if (confidence >= 90) return 'bg-green-500';
    if (confidence >= 80) return 'bg-green-400';
    if (confidence >= 70) return 'bg-yellow-500';
    if (confidence >= 60) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getConfidenceLevel = (confidence) => {
    if (confidence >= 90) return { level: 'Rất cao', color: 'bg-green-100 text-green-800' };
    if (confidence >= 80) return { level: 'Cao', color: 'bg-green-100 text-green-800' };
    if (confidence >= 70) return { level: 'Trung bình cao', color: 'bg-yellow-100 text-yellow-800' };
    if (confidence >= 60) return { level: 'Trung bình', color: 'bg-orange-100 text-orange-800' };
    return { level: 'Thấp', color: 'bg-red-100 text-red-800' };
  };

  const getRiskAssessment = (confidence, isMalignant) => {
    if (isMalignant) {
      if (confidence >= 80) return { risk: 'Rất cao', color: 'bg-red-100 text-red-800' };
      if (confidence >= 60) return { risk: 'Cao', color: 'bg-orange-100 text-orange-800' };
      return { risk: 'Trung bình', color: 'bg-yellow-100 text-yellow-800' };
    } else {
      if (confidence >= 90) return { risk: 'Rất thấp', color: 'bg-green-100 text-green-800' };
      if (confidence >= 80) return { risk: 'Thấp', color: 'bg-green-100 text-green-800' };
      return { risk: 'Trung bình', color: 'bg-yellow-100 text-yellow-800' };
    }
  };

  const confidenceLevel = getConfidenceLevel(confidence);
  const riskAssessment = getRiskAssessment(confidence, isMalignant);

  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <h4 className="font-semibold text-gray-700 mb-3">Độ Chắc Chắn (Confidence):</h4>
      
      {/* Thanh độ Chắc Chắn */}
      <div className="mb-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Độ Chắc Chắn</span>
          <span className={`font-bold text-lg ${getConfidenceColor(confidence)}`}>
            {confidence}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all duration-500 ${getConfidenceBarColor(confidence)}`}
            style={{ width: `${confidence}%` }}
          ></div>
        </div>
      </div>
      
      {/* Thông tin chi tiết về độ Chắc Chắn */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-white rounded-lg p-3 border">
          <div className="text-center">
            <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${confidenceLevel.color}`}>
              {confidenceLevel.level}
            </div>
            <p className="text-xs text-gray-500 mt-1">Mức độ tin cậy</p>
          </div>
        </div>
        <div className="bg-white rounded-lg p-3 border">
          <div className="text-center">
            <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${riskAssessment.color}`}>
              {riskAssessment.risk}
            </div>
            <p className="text-xs text-gray-500 mt-1">Đánh giá rủi ro</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfidenceIndicator;
