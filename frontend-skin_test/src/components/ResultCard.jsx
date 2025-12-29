import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ConfidenceIndicator from './ConfidenceIndicator';
import ModelComparisonTable from './ModelComparisonTable';

// Helper function để lấy tên hiển thị của model
const getModelDisplayName = (modelKey) => {
  const modelNames = {
    'vit': 'Vision Transformer (ViT)',
    'efficientnet': 'EfficientNet-B4',
    'vit_new': 'Vision Transformer V2 (Marco F1)',
    'efficientnet_new': 'EfficientNet-B4 Main',
    'vit_small': 'Vision Transformer Small',
    'effnet': 'EfficientNet',
    'transformer': 'Vision Transformer',
    'cnn': 'Convolutional Neural Network'
  };
  
  return modelNames[modelKey] || modelKey.charAt(0).toUpperCase() + modelKey.slice(1);
};

const ResultCard = ({ result, className = "" }) => {
  const [showDetails, setShowDetails] = useState(false);

  if (!result) return null;

  // Kiểm tra xem có kết quả từ ensemble không
  const hasEnsembleResults = result.ensemble || result.individualResults;
  const hasIndividualResults = result.individualResults && Object.keys(result.individualResults).length > 0;
  
  // Fix: Kiểm tra ensemble type dựa trên modelUsed hoặc có dữ liệu ensemble
  const isEnsembleFromModel = result.modelUsed === 'ensemble';
  const isEnsembleFromData = !!(result.ensemble || result.individualResults || result.voting_method || result.votingDetails);
  const isEnsembleType = isEnsembleFromModel || isEnsembleFromData;

  // Helper function để lấy tên model hiển thị  
  const getModelDisplayName = (modelName) => {
    if (!modelName) return 'Unknown Model';
    
    const modelNames = {
      'vit_small_384': 'ViT Small 384',
      'efficientnet_b0': 'EfficientNet B0', 
      'vit_large_384_v2': 'ViT Large 384 V2',
      'efficientnet_main': 'EfficientNet Main',
      'ensemble': 'Hệ thống Ensemble AI',
      'vit': 'Vision Transformer (ViT)',
      'efficientnet': 'EfficientNet-B4',
      'vit_new': 'Vision Transformer V2 (best_vit_small_384_marcoF1)',
      'efficientnet_new': 'EfficientNet Main (last_effnetb4_main)',
      'vit_small': 'Vision Transformer Small',
      'effnet': 'EfficientNet',
      'transformer': 'Vision Transformer',
      'cnn': 'Convolutional Neural Network',
      // Thêm mapping cho model file names
      'best_vit_small_384_marcoF1': 'Vision Transformer V2 (best_vit_small_384_marcoF1)',
      'last_effnetb4_main': 'EfficientNet Main (last_effnetb4_main)',
      'best_vit_small_384_marcoF1.pth': 'Vision Transformer V2 (best_vit_small_384_marcoF1)',
      'last_effnetb4_main.pth': 'EfficientNet Main (last_effnetb4_main)'
    };
    
    return modelNames[modelName] || modelName.replace(/_/g, ' ').toUpperCase();
  };

  // Chuẩn bị dữ liệu để hiển thị
  const displayResult = {
    disease: result.disease || result.diagnosis || 'Không xác định',
    confidence: result.confidence || 0,
    modelUsed: result.modelUsed || 'single',
    ensemble: result.ensemble || null,
    votingDetails: result.votingDetails || null,
    individualResults: result.individualResults || {}
  };

  // Tính toán thống kê ensemble  
  const ensembleStats = hasEnsembleResults && result.ensemble?.results ? {
    totalModels: result.ensemble.results.length,
    successfulModels: result.ensemble.results.filter(r => r.confidence > 0.5).length,
    averageConfidence: result.ensemble.results.reduce((sum, r) => sum + r.confidence, 0) / result.ensemble.results.length,
    consensusLevel: result.ensemble.votingStrategy || 'Smart Voting'
  } : hasIndividualResults ? {
    totalModels: Object.keys(result.individualResults).length,
    successfulModels: Object.values(result.individualResults).filter(r => r.confidence > 0.5).length,
    averageConfidence: Object.values(result.individualResults).reduce((sum, r) => sum + r.confidence, 0) / Object.keys(result.individualResults).length,
    consensusLevel: 'Smart Voting'
  } : null;

  return (
    <div className={`bg-white rounded-xl shadow-lg p-6 border border-gray-200 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-800">Kết quả chẩn đoán Ensemble</h3>
        <div className="flex items-center space-x-2">
          {/* Nút Lịch sử */}
          <Link
            to="/lich-su"
            className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium hover:bg-purple-200 transition-colors"
          >
            📚 Xem lịch sử
          </Link>
          {/* Luôn hiển thị nút Chi tiết chẩn đoán */}
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium hover:bg-blue-200 transition-colors"
          >
            {showDetails ? 'Ẩn chi tiết' : 'Chi tiết 4 mô hình'}
          </button>
          <div className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            {hasEnsembleResults ? 'Ensemble AI' : 'Single AI'}
          </div>
        </div>
      </div>
      
      <div className="space-y-4">
        {/* Thông tin mô hình được sử dụng */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg mr-3">
                <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"/>
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {isEnsembleType ? 'Hệ thống Ensemble AI' : 'Mô hình AI đơn lẻ'}
                </h3>
                <p className="text-sm text-gray-600">
                  {isEnsembleType ? 
                    `Sử dụng ${ensembleStats?.totalModels || 4} mô hình AI với công nghệ Smart Voting` :
                    `Sử dụng: ${getModelDisplayName(displayResult.modelUsed)}`
                  }
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                isEnsembleType ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
              }`}>
                {isEnsembleType ? `🚀 ${ensembleStats?.totalModels || 4} Models` : '🔬 Single Model'}
              </div>
              {isEnsembleType && ensembleStats && (
                <div className="text-xs text-gray-500 mt-1">
                  Consensus: {ensembleStats.consensusLevel}
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Kết quả chẩn đoán cuối cùng */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h4 className="font-semibold text-gray-700 mb-2 flex items-center">
                <svg className="w-5 h-5 mr-2 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                Kết quả chẩn đoán cuối cùng
              </h4>
              <p className="text-xl font-bold text-gray-900 mb-2">{displayResult.disease}</p>
              {isEnsembleType ? (
              <div className="bg-white rounded-lg p-3 border border-green-200">
                <p className="text-sm text-gray-700 mb-2">
                  <span className="font-semibold">🎯 Kết quả từ:</span> {isEnsembleType ? 'Hệ thống Ensemble AI' : getModelDisplayName(displayResult.modelUsed)}
                </p>
                {isEnsembleType && (
                  <>
                    <p className="text-sm text-gray-700 mb-2">
                      <span className="font-semibold">🏆 Model quyết định cuối cùng:</span> {
                        result.winning_model_display || 
                        result.votingDetails?.winning_model_display ||
                        getModelDisplayName(result.winning_model) ||
                        getModelDisplayName(result.votingDetails?.winning_model) ||
                        'Hệ thống Ensemble AI'
                      }
                    </p>
                    <p className="text-sm text-gray-700 mb-2">
                      <span className="font-semibold">�️ Phương thức:</span> {result.voting_method || result.ensemble?.votingStrategy || result.votingDetails?.voting_strategy || 'Smart Voting'}
                    </p>
                  </>
                )}
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">🔬 Số mô hình tham gia:</span> {isEnsembleType ? (ensembleStats?.totalModels || result.models_count || 4) : 1} models
                </p>
              </div>
            ) : (
              <div className="bg-white rounded-lg p-3 border border-green-200">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">🤖 Mô hình sử dụng:</span> {getModelDisplayName(displayResult.modelUsed)}
                </p>
              </div>
            )}
            </div>
            <div className="ml-4">
              <div className="bg-green-100 rounded-full p-3">
                <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
        
        {/* Độ Chắc Chắn chi tiết - Sử dụng component mới */}
        <ConfidenceIndicator 
          confidence={displayResult.confidence} 
          isMalignant={result.isMalignant} 
        />

        {/* Mô tả bệnh */}
        {result.description && (
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-700 mb-2">Mô tả:</h4>
            <p className="text-gray-700">{result.description}</p>
          </div>
        )}

        {/* Khuyến nghị */}
        {result.recommendations && result.recommendations.length > 0 && (
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-700 mb-2">Khuyến nghị:</h4>
            <ul className="list-disc list-inside space-y-1">
              {result.recommendations.map((rec, index) => (
                <li key={index} className="text-gray-700">{rec}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Chi tiết chẩn đoán - Thông tin Ensemble */}
        {showDetails && (
          <div className="space-y-6">
            {/* Thông tin Ensemble System */}
            {result.ensemble && (
              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4 border border-purple-200">
                <h4 className="font-semibold text-gray-700 mb-3 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  Thông tin Ensemble System
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600">{result.ensemble.totalModels}</p>
                    <p className="text-sm text-gray-600">Mô hình AI</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold text-purple-600 capitalize">{result.ensemble.votingStrategy}</p>
                    <p className="text-sm text-gray-600">Voting Strategy</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold text-purple-600 capitalize">{result.ensemble.consensusLevel}</p>
                    <p className="text-sm text-gray-600">Consensus Level</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold text-purple-600 capitalize">{result.ensemble.recommendationStrength}</p>
                    <p className="text-sm text-gray-600">Recommendation</p>
                  </div>
                </div>
              </div>
            )}

            {/* Bảng so sánh chi tiết các mô hình - CHỈ HIỂN THỊ KHI BẤM NUT */}
            {showDetails && hasIndividualResults && (
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-700 mb-4 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"/>
                  </svg>
                  📊 Bảng so sánh chi tiết từ {Object.keys(result.individualResults || {}).length} mô hình AI
                </h4>
                
                {/* Thống kê tóm tắt */}
                {ensembleStats && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="bg-white rounded-lg p-3 text-center border">
                      <div className="text-lg font-bold text-blue-600">{ensembleStats.totalModels}</div>
                      <div className="text-xs text-gray-600">Tổng mô hình</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 text-center border">
                      <div className="text-lg font-bold text-green-600">{ensembleStats.successfulModels}</div>
                      <div className="text-xs text-gray-600">Mô hình tin cậy</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 text-center border">
                      <div className="text-lg font-bold text-purple-600">{ensembleStats.averageConfidence.toFixed(1)}%</div>
                      <div className="text-xs text-gray-600">Tin cậy trung bình</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 text-center border">
                      <div className="text-lg font-bold text-orange-600">{displayResult.confidence}%</div>
                      <div className="text-xs text-gray-600">Kết quả cuối cùng</div>
                    </div>
                  </div>
                )}
                
                {/* Table Header */}
                <div className="bg-white rounded-lg overflow-hidden border border-gray-200 shadow-sm">
                  <table className="w-full">
                    <thead className="bg-gradient-to-r from-gray-100 to-gray-200">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">🤖 Mô hình AI</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">🏥 Chẩn đoán</th>
                        <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900">📈 Độ tin cậy</th>
                        <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900">✅ Trạng thái</th>
                        <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900">🎯 Ảnh hưởng</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {Object.entries(result.individualResults || {}).map(([modelKey, modelResult], index) => {
                        const isWinningModel = modelResult.disease === displayResult.disease && Math.abs(modelResult.confidence - displayResult.confidence) < 5;
                        return (
                          <tr key={modelKey} className={`${
                            index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                          } ${isWinningModel ? 'ring-2 ring-green-200 bg-green-50' : ''} hover:bg-blue-50 transition-colors`}>
                            <td className="px-4 py-3">
                              <div className="flex items-center">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${
                                  modelResult.isValid ? 'bg-gradient-to-r from-blue-100 to-blue-200' : 'bg-red-100'
                                } ${isWinningModel ? 'ring-2 ring-green-400' : ''}`}>
                                  <span className={`text-sm font-bold ${
                                    modelResult.isValid ? 'text-blue-700' : 'text-red-600'
                                  }`}>
                                    {index + 1}
                                  </span>
                                </div>
                                <div>
                                  <p className="font-semibold text-gray-900 text-sm">
                                    {getModelDisplayName(modelKey)}
                                  </p>
                                  <p className="text-xs text-gray-500">
                                    Model: {modelKey}
                                  </p>
                                  {isWinningModel && (
                                    <p className="text-xs text-green-600 font-medium">
                                      🏆 Mô hình chính
                                    </p>
                                  )}
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              {modelResult.isValid ? (
                                <div>
                                  <p className="text-sm text-gray-900 font-medium">
                                    {modelResult.disease}
                                  </p>
                                  <p className="text-xs text-gray-500">
                                    {modelResult.disease === displayResult.disease ? '✓ Trùng khớp' : '⚠️ Khác biệt'}
                                  </p>
                                </div>
                              ) : (
                                <p className="text-sm text-red-600">❌ Lỗi xử lý</p>
                              )}
                            </td>
                            <td className="px-4 py-3 text-center">
                              {modelResult.isValid ? (
                                <div className="flex flex-col items-center">
                                  <div className="w-16 bg-gray-200 rounded-full h-3 mb-1">
                                    <div 
                                      className={`h-3 rounded-full ${
                                        modelResult.confidence >= 80 ? 'bg-gradient-to-r from-green-400 to-green-600' :
                                        modelResult.confidence >= 60 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' :
                                        'bg-gradient-to-r from-red-400 to-red-600'
                                      }`} 
                                      style={{width: `${Math.min(modelResult.confidence, 100)}%`}}
                                    ></div>
                                  </div>
                                  <span className="text-sm font-bold text-gray-900">
                                    {modelResult.confidence}%
                                  </span>
                                  <span className="text-xs text-gray-500">
                                    {modelResult.confidence >= 80 ? 'Cao' : modelResult.confidence >= 60 ? 'Trung bình' : 'Thấp'}
                                  </span>
                                </div>
                              ) : (
                                <span className="text-sm text-red-500">N/A</span>
                              )}
                            </td>
                            <td className="px-4 py-3 text-center">
                              <div className="flex flex-col items-center">
                                <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                                  modelResult.isValid 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-red-100 text-red-800'
                                }`}>
                                  {modelResult.isValid ? '✓ Thành công' : '✗ Lỗi'}
                                </span>
                                {modelResult.isValid && (
                                  <span className="text-xs text-gray-500 mt-1">
                                    {modelResult.confidence >= 70 ? 'Đáng tin' : 'Cần xem xét'}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="px-4 py-3 text-center">
                              <div className="flex flex-col items-center">
                                {isWinningModel ? (
                                  <span className="inline-flex px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                    🏆 Chính
                                  </span>
                                ) : modelResult.disease === displayResult.disease ? (
                                  <span className="inline-flex px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                    🤝 Hỗ trợ
                                  </span>
                                ) : (
                                  <span className="inline-flex px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                    📊 Tham khảo
                                  </span>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                
                  {/* Ghi chú giải thích */}
                  <div className="bg-gray-50 px-4 py-3 border-t">
                    <div className="text-xs text-gray-600">
                      <p className="mb-1">
                        <span className="font-semibold">🏆 Mô hình chính:</span> Mô hình có kết quả trùng khớp với chẩn đoán cuối cùng
                      </p>
                      <p className="mb-1">
                        <span className="font-semibold">🤝 Hỗ trợ:</span> Mô hình có cùng chẩn đoán nhưng độ tin cậy khác
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Phần giải thích voting process */}
                {isEnsembleType && (
                  <div className="mt-4 bg-indigo-50 rounded-lg p-4 border border-indigo-200">
                    <h5 className="font-semibold text-gray-700 mb-3 flex items-center">
                      <svg className="w-5 h-5 mr-2 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd"/>
                      </svg>
                      🎯 Quá trình ra quyết định Ensemble
                    </h5>
                    
                    <div className="bg-white rounded-lg p-4 border border-indigo-200">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h6 className="font-medium text-gray-800 mb-2">📋 Thông tin quá trình:</h6>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Voting Strategy:</span>
                              <span className="font-medium text-gray-900">
                                {result.ensemble?.votingStrategy || result.votingDetails?.voting_strategy || 'Smart Voting'}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Consensus Level:</span>
                              <span className="font-medium text-gray-900">
                                {result.ensemble?.consensusLevel || 'High'}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Models Used:</span>
                              <span className="font-medium text-gray-900">{ensembleStats?.totalModels || 4}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Success Rate:</span>
                              <span className="font-medium text-gray-900">
                                {ensembleStats ? `${((ensembleStats.successfulModels / ensembleStats.totalModels) * 100).toFixed(0)}%` : 'N/A'}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                      <div>
                        <h6 className="font-medium text-gray-800 mb-2">🏆 Kết quả cuối cùng được chọn bởi:</h6>
                        <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                          <div className="flex items-center mb-2">
                            <div className="w-4 h-4 bg-green-500 rounded-full mr-2"></div>
                            <span className="font-semibold text-green-800">
                              {result.winning_model_display || 
                               result.votingDetails?.winning_model_display ||
                               getModelDisplayName(result.winning_model || result.votingDetails?.winning_model) || 
                               'Hệ thống Ensemble AI'}
                            </span>
                          </div>
                          <p className="text-sm text-green-700">
                            {isEnsembleType ? 
                              `Kết quả từ hệ thống Ensemble với ${ensembleStats?.totalModels || 4} mô hình AI. Quyết định cuối cùng từ ${
                                result.winning_model_display || 
                                result.votingDetails?.winning_model_display ||
                                'mô hình có độ tin cậy cao nhất'
                              } sử dụng thuật toán ${result.voting_method || result.votingDetails?.voting_strategy || 'Smart Voting'}.` :
                              `Kết quả từ mô hình đơn lẻ ${getModelDisplayName(result.modelUsed)}.`
                            }
                          </p>
                          {result.votingDetails?.final_decision_reason && (
                            <p className="text-xs text-green-600 mt-2 font-medium">
                              💡 {result.votingDetails.final_decision_reason}
                            </p>
                          )}
                          {result.ak_detection_reason && (
                            <p className="text-xs text-orange-600 mt-2 font-medium">
                              🎯 AK Detection: {result.ak_detection_reason}
                            </p>
                          )}
                        </div>
                      </div>
                      </div>
                      
                      {/* Giải thích voting algorithm */}
                      <div className="mt-4 pt-4 border-t border-indigo-200">
                        <h6 className="font-medium text-gray-800 mb-2">🧠 Cách thức hoạt động Smart Voting:</h6>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                          <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                            <div className="font-semibold text-blue-800 mb-1">1. Unanimous (Đồng thuận)</div>
                            <p className="text-blue-700">Nếu tất cả models đều đưa ra cùng 1 chẩn đoán → Chọn kết quả có confidence cao nhất</p>
                          </div>
                          <div className="bg-yellow-50 rounded-lg p-3 border border-yellow-200">
                            <div className="font-semibold text-yellow-800 mb-1">2. Majority (Đa số)</div>
                            <p className="text-yellow-700">Nếu có &gt;50% models cùng chẩn đoán → Chọn kết quả trung bình của nhóm đa số</p>
                          </div>
                          <div className="bg-purple-50 rounded-lg p-3 border border-purple-200">
                            <div className="font-semibold text-purple-800 mb-1">3. Split (Phân tán)</div>
                            <p className="text-purple-700">Nếu các models cho kết quả khác nhau → Chọn model có confidence cao nhất</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Summary thống kê */}
                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-white rounded-lg border">
                    <p className="text-lg font-bold text-blue-600">
                      {Object.values(result.individualResults).filter(r => r.isValid).length}
                    </p>
                    <p className="text-xs text-gray-600">Models thành công</p>
                  </div>
                  <div className="text-center p-3 bg-white rounded-lg border">
                    <p className="text-lg font-bold text-green-600">
                      {result.confidence}%
                    </p>
                    <p className="text-xs text-gray-600">Độ tin cậy tổng</p>
                  </div>
                  <div className="text-center p-3 bg-white rounded-lg border">
                    <p className="text-lg font-bold text-purple-600 capitalize">
                      {result.ensemble?.consensusLevel || 'Unknown'}
                    </p>
                    <p className="text-xs text-gray-600">Consensus Level</p>
                  </div>
                  <div className="text-center p-3 bg-white rounded-lg border">
                    <p className="text-lg font-bold text-orange-600 capitalize">
                      {result.ensemble?.votingStrategy || 'Single'}
                    </p>
                    <p className="text-xs text-gray-600">Voting Strategy</p>
                  </div>
                </div>
              </div>
            )}

            {/* Thông tin Voting Details nếu có - CHỈ HIỂN THỊ KHI BẤM NUT */}
            {showDetails && result.votingDetails && Object.keys(result.votingDetails).length > 0 ? (
              <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                <h4 className="font-semibold text-gray-700 mb-3 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd"/>
                  </svg>
                  Chi tiết Voting Process
                </h4>
                <div className="bg-white rounded-lg p-4 border">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    {Object.entries(result.votingDetails).map(([key, value]) => (
                      <div key={key} className="flex justify-between">
                        <span className="font-medium text-gray-700 capitalize">
                          {key.replace(/_/g, ' ')}:
                        </span>
                        <span className="text-gray-900">
                          {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Thông tin tóm tắt voting nếu không có chi tiết */
              hasEnsembleResults && (
                <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                  <h4 className="font-semibold text-gray-700 mb-3 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    Thông tin Ensemble Voting
                  </h4>
                  <div className="bg-white rounded-lg p-4 border">
                    <div className="text-sm text-gray-700">
                      <p className="mb-2">
                        🗳️ <strong>Phương thức voting:</strong> {result.ensemble?.votingStrategy || 'Smart Voting'}
                      </p>
                      <p className="mb-2">
                        🎯 <strong>Consensus level:</strong> {result.ensemble?.consensusLevel || 'Majority'}
                      </p>
                      <p className="mb-2">
                        📊 <strong>Số mô hình tham gia:</strong> {result.ensemble?.totalModels || 4} models
                      </p>
                      <p>
                        ⭐ <strong>Khuyến nghị:</strong> {result.ensemble?.recommendationStrength || 'Medium'}
                      </p>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        )}
        
        {/* Cảnh báo quan trọng */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <div className="text-blue-800 text-sm">
              <p className="mb-2">
                <strong>Lưu ý quan trọng:</strong> Kết quả này chỉ mang tính chất tham khảo.
              </p>
              
              {hasEnsembleResults ? (
                <p className="mb-2">
                  🤖 <strong>Hệ thống Ensemble AI:</strong> Sử dụng {result.ensemble?.totalModels || 4} mô hình AI 
                  với thuật toán voting thông minh để đưa ra kết quả tối ưu nhất.
                </p>
              ) : (
                <p className="mb-2">
                  🤖 <strong>Mô hình đã train:</strong> {result.modelUsed || 'Single AI Model'}
                </p>
              )}
              
              <p>
                Độ tin cậy <strong>{result.confidence}%</strong> cho thấy hệ thống AI 
                {result.confidence >= 80 ? ' rất tự tin' : result.confidence >= 60 ? ' khá tự tin' : ' ít tự tin'} 
                về chẩn đoán, tuy nhiên vẫn cần tham khảo ý kiến bác sĩ chuyên khoa để có chẩn đoán chính xác.
                {result.confidence < 75 && (
                  <span className="font-semibold text-blue-900">
                    {' '}Đặc biệt khi độ tin cậy dưới 75%, khuyến cáo mạnh mẽ đi bệnh viện để có chẩn đoán chính xác.
                  </span>
                )}
              </p>
              
              {result.ensemble && (
                <p className="mt-2 text-xs text-blue-700">
                  💡 Ensemble System sử dụng {result.ensemble.votingStrategy} strategy 
                  với {result.ensemble.consensusLevel} consensus level.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
