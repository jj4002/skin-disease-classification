import React, { useState } from 'react';

const ModelSelectorDemo = () => {
  const [selectedModel, setSelectedModel] = useState(null);

  const modelDetails = {
    vit: {
      name: 'Vision Transformer (ViT)',
      description: 'Model Transformer với hiệu năng ổn định',
      icon: '🧠',
      color: 'blue',
      features: ['Transformer Architecture', 'Input 384x384', 'Deep Learning']
    },
    efficientnet: {
      name: 'EfficientNet-B4',
      description: 'Model CNN với độ chính xác cao',
      icon: '🔬',
      color: 'green',
      features: ['CNN Architecture', 'Input 380x380', 'High Accuracy']
    },
    vit_new: {
      name: 'Vision Transformer V2',
      description: 'Phiên bản ViT cải tiến mới nhất',
      icon: '🚀',
      color: 'purple',
      features: ['Enhanced ViT', 'Input 384x384', 'Latest Version']
    },
    efficientnet_new: {
      name: 'EfficientNet-B4 Main',
      description: 'Phiên bản EfficientNet Main mới nhất',
      icon: '⚡',
      color: 'indigo',
      features: ['Main Version', 'Input 380x380', 'Optimized Performance']
    }
  };

  const getColorClasses = (color, isSelected) => {
    const colors = {
      blue: isSelected 
        ? 'border-blue-500 bg-blue-50 text-blue-900' 
        : 'border-blue-200 hover:border-blue-300 hover:bg-blue-50',
      green: isSelected 
        ? 'border-green-500 bg-green-50 text-green-900' 
        : 'border-green-200 hover:border-green-300 hover:bg-green-50',
      purple: isSelected 
        ? 'border-purple-500 bg-purple-50 text-purple-900' 
        : 'border-purple-200 hover:border-purple-300 hover:bg-purple-50',
      indigo: isSelected 
        ? 'border-indigo-500 bg-indigo-50 text-indigo-900' 
        : 'border-indigo-200 hover:border-indigo-300 hover:bg-indigo-50'
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Demo 4 AI Models
          </h1>
          <p className="text-lg text-gray-600">
            Kiểm tra hiển thị đầy đủ 4 models AI
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-600 rounded-full flex items-center justify-center mr-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Chọn Model AI</h3>
              <p className="text-gray-600">Chọn mô hình AI để thực hiện chẩn đoán</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {Object.entries(modelDetails).map(([modelType, details]) => {
              const isSelected = selectedModel === modelType;
              
              return (
                <div
                  key={modelType}
                  className={`
                    relative cursor-pointer rounded-xl border-2 p-6 transition-all duration-300
                    ${getColorClasses(details.color, isSelected)}
                    hover:shadow-lg transform hover:scale-105
                    ${isSelected ? 'shadow-lg ring-2 ring-offset-2' : ''}
                  `}
                  style={isSelected ? { ringColor: `var(--color-${details.color}-500)` } : {}}
                  onClick={() => setSelectedModel(modelType)}
                >
                  {/* Selection indicator */}
                  {isSelected && (
                    <div className="absolute top-3 right-3">
                      <div className={`w-6 h-6 rounded-full bg-${details.color}-500 flex items-center justify-center`}>
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  )}

                  {/* Model icon and name */}
                  <div className="flex items-center mb-3">
                    <span className="text-3xl mr-4">{details.icon}</span>
                    <div>
                      <h4 className="font-bold text-lg">{details.name}</h4>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-${details.color}-100 text-${details.color}-800`}>
                        <span className={`w-2 h-2 bg-${details.color}-400 rounded-full mr-2`}></span>
                        Sẵn sàng
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-600 mb-4">
                    {details.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2">
                    {details.features.map((feature, index) => (
                      <div key={index} className="flex items-center text-sm">
                        <svg className={`w-4 h-4 mr-2 text-${details.color}-500`} fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Model selection info */}
          {selectedModel && (
            <div className={`mt-8 p-6 rounded-lg border border-${modelDetails[selectedModel].color}-200 bg-${modelDetails[selectedModel].color}-50`}>
              <div className="flex items-center">
                <span className="text-3xl mr-4">{modelDetails[selectedModel].icon}</span>
                <div>
                  <p className="font-bold text-lg text-gray-900">
                    Đã chọn: {modelDetails[selectedModel].name}
                  </p>
                  <p className="text-gray-600">
                    {modelDetails[selectedModel].description}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Summary */}
          <div className="mt-8 p-6 bg-gray-50 rounded-xl">
            <h4 className="font-bold text-gray-900 mb-3">📊 Tổng kết Models:</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(modelDetails).map(([key, details]) => (
                <div key={key} className="text-center">
                  <span className="text-2xl">{details.icon}</span>
                  <p className="text-sm font-medium text-gray-900 mt-1">{details.name}</p>
                  <p className={`text-xs text-${details.color}-600`}>{key}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelSelectorDemo;
