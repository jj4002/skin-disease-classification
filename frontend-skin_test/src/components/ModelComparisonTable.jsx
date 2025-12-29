import React from 'react';

const ModelComparisonTable = ({ allModelsResults, bestModelName }) => {
  if (!allModelsResults || Object.keys(allModelsResults).length <= 1) {
    return (
      <div className="bg-white rounded-lg p-4 border">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <h5 className="font-semibold text-gray-800 mb-2">Model đang hoạt động</h5>
          <p className="text-sm text-gray-600 mb-2">
            {Object.values(allModelsResults)[0]?.modelUsed || 'Unknown Model'}
          </p>
          <p className="text-xs text-gray-500">
            Hiện tại chỉ có 1 model hoạt động. Hệ thống sẽ tự động sử dụng model này.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Model
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Bệnh
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Độ chắc chắn
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Ghi chú
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {Object.entries(allModelsResults).map(([modelKey, modelResult]) => {
            const isBestModel = modelKey === bestModelName;
            return (
              <tr key={modelKey} className={isBestModel ? 'bg-green-50' : 'bg-white'}>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-900">
                      {modelResult.modelUsed}
                    </span>
                    {isBestModel && (
                      <span className="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Tốt nhất
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                  {modelResult.disease}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    modelResult.confidence >= 80 ? 'bg-green-100 text-green-800' :
                    modelResult.confidence >= 60 ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {modelResult.confidence}%
                  </span>
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                  {modelResult.confidence < 75 ? '⚠️ Khuyến cáo đi bệnh viện' : '✅ Độ tin cậy tốt'}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ModelComparisonTable;
