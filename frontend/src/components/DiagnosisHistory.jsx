import React, { useState, useEffect } from 'react';

const DiagnosisHistory = ({ userId }) => {
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (userId) {
      fetchHistory();
    }
  }, [userId]);

  const fetchHistory = async () => {
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(`/api/history/${userId}`);
      const data = await response.json();

      if (data.success) {
        setHistory(data.history);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Không thể tải lịch sử chẩn đoán');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-700">{error}</p>
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
        <p className="text-gray-600">Chưa có lịch sử chẩn đoán nào</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">Lịch sử chẩn đoán</h3>
      
      <div className="grid gap-4">
        {history.map((item) => (
          <div key={item.id} className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-500">
                {new Date(item.created_at).toLocaleDateString('vi-VN')}
              </span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                item.confidence >= 80 ? 'bg-green-100 text-green-800' :
                item.confidence >= 60 ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {item.confidence}%
              </span>
            </div>
            
            <div className="mb-2">
              <span className="font-medium text-gray-800">Bệnh:</span>
              <span className="ml-2 text-gray-600">{item.diagnosis}</span>
            </div>
            
            <div className="mb-2">
              <span className="font-medium text-gray-800">Model:</span>
              <span className="ml-2 text-gray-600">{item.model_used}</span>
            </div>
            
            {item.original_filename && (
              <div className="text-sm text-gray-500">
                File: {item.original_filename}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DiagnosisHistory;
