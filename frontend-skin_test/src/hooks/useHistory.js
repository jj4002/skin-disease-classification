import { useState, useEffect, useCallback } from 'react';

const HISTORY_STORAGE_KEY = 'skin_diagnosis_history';
const MAX_HISTORY_ITEMS = 50; // Giới hạn số lượng kết quả lưu trữ

export const useHistory = () => {
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load lịch sử từ localStorage khi component mount
  useEffect(() => {
    loadHistory();
  }, []);

  // Load lịch sử từ localStorage
  const loadHistory = useCallback(() => {
    try {
      setIsLoading(true);
      const savedHistory = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (savedHistory) {
        const parsedHistory = JSON.parse(savedHistory);
        // Sắp xếp theo thời gian mới nhất
        const sortedHistory = parsedHistory.sort((a, b) => 
          new Date(b.timestamp) - new Date(a.timestamp)
        );
        setHistory(sortedHistory);
      }
    } catch (error) {
      console.error('Error loading history:', error);
      setHistory([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Lưu kết quả chẩn đoán vào lịch sử
  const saveToHistory = useCallback((diagnosisResult) => {
    try {
      // Tạo ID duy nhất cho kết quả
      const historyItem = {
        id: Date.now() + Math.random().toString(36).substr(2, 9),
        ...diagnosisResult,
        savedAt: new Date().toISOString()
      };

      const currentHistory = JSON.parse(localStorage.getItem(HISTORY_STORAGE_KEY) || '[]');
      
      // Thêm kết quả mới vào đầu danh sách
      const updatedHistory = [historyItem, ...currentHistory];
      
      // Giới hạn số lượng items
      const limitedHistory = updatedHistory.slice(0, MAX_HISTORY_ITEMS);
      
      // Lưu vào localStorage
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(limitedHistory));
      
      // Cập nhật state
      setHistory(limitedHistory);
      
      console.log('✅ Đã lưu kết quả vào lịch sử:', historyItem.disease);
      return true;
    } catch (error) {
      console.error('Error saving to history:', error);
      return false;
    }
  }, []);

  // Xóa một item khỏi lịch sử
  const removeFromHistory = useCallback((itemId) => {
    try {
      const currentHistory = JSON.parse(localStorage.getItem(HISTORY_STORAGE_KEY) || '[]');
      const updatedHistory = currentHistory.filter(item => item.id !== itemId);
      
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updatedHistory));
      setHistory(updatedHistory);
      
      console.log('✅ Đã xóa item khỏi lịch sử:', itemId);
      return true;
    } catch (error) {
      console.error('Error removing from history:', error);
      return false;
    }
  }, []);

  // Xóa toàn bộ lịch sử
  const clearHistory = useCallback(() => {
    try {
      localStorage.removeItem(HISTORY_STORAGE_KEY);
      setHistory([]);
      console.log('✅ Đã xóa toàn bộ lịch sử');
      return true;
    } catch (error) {
      console.error('Error clearing history:', error);
      return false;
    }
  }, []);

  // Tìm kiếm trong lịch sử
  const searchHistory = useCallback((searchTerm) => {
    if (!searchTerm.trim()) {
      return history;
    }

    const lowercaseSearch = searchTerm.toLowerCase();
    return history.filter(item => 
      item.disease?.toLowerCase().includes(lowercaseSearch) ||
      item.fileName?.toLowerCase().includes(lowercaseSearch) ||
      item.description?.toLowerCase().includes(lowercaseSearch)
    );
  }, [history]);

  // Lấy thống kê lịch sử
  const getHistoryStats = useCallback(() => {
    const stats = {
      totalTests: history.length,
      diseaseCount: {},
      modelUsageCount: {},
      recentTests: history.slice(0, 5),
      averageConfidence: 0
    };

    if (history.length > 0) {
      // Đếm số lượng mỗi loại bệnh
      history.forEach(item => {
        const disease = item.disease || 'Unknown';
        stats.diseaseCount[disease] = (stats.diseaseCount[disease] || 0) + 1;
        
        const model = item.winning_model_display || item.modelUsed || 'Unknown';
        stats.modelUsageCount[model] = (stats.modelUsageCount[model] || 0) + 1;
      });

      // Tính confidence trung bình
      const totalConfidence = history.reduce((sum, item) => sum + (item.confidence || 0), 0);
      stats.averageConfidence = Math.round(totalConfidence / history.length * 100) / 100;
    }

    return stats;
  }, [history]);

  // Export lịch sử ra file JSON
  const exportHistory = useCallback(() => {
    try {
      const dataStr = JSON.stringify(history, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `skin_diagnosis_history_${new Date().toISOString().split('T')[0]}.json`;
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      URL.revokeObjectURL(url);
      console.log('✅ Đã export lịch sử');
      return true;
    } catch (error) {
      console.error('Error exporting history:', error);
      return false;
    }
  }, [history]);

  // Import lịch sử từ file JSON
  const importHistory = useCallback((file) => {
    return new Promise((resolve, reject) => {
      try {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const importedData = JSON.parse(e.target.result);
            if (Array.isArray(importedData)) {
              // Merge với lịch sử hiện tại
              const currentHistory = JSON.parse(localStorage.getItem(HISTORY_STORAGE_KEY) || '[]');
              const mergedHistory = [...importedData, ...currentHistory];
              
              // Remove duplicates dựa trên timestamp và fileName
              const uniqueHistory = mergedHistory.filter((item, index, self) => 
                index === self.findIndex(t => 
                  t.timestamp === item.timestamp && t.fileName === item.fileName
                )
              );
              
              // Sắp xếp và giới hạn
              const sortedHistory = uniqueHistory
                .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
                .slice(0, MAX_HISTORY_ITEMS);
              
              localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(sortedHistory));
              setHistory(sortedHistory);
              
              console.log('✅ Đã import lịch sử:', sortedHistory.length, 'items');
              resolve(sortedHistory.length);
            } else {
              reject(new Error('Invalid file format'));
            }
          } catch (parseError) {
            reject(new Error('Invalid JSON file'));
          }
        };
        reader.onerror = () => reject(new Error('Error reading file'));
        reader.readAsText(file);
      } catch (error) {
        reject(error);
      }
    });
  }, []);

  return {
    history,
    isLoading,
    saveToHistory,
    removeFromHistory,
    clearHistory,
    searchHistory,
    getHistoryStats,
    exportHistory,
    importHistory,
    loadHistory
  };
};

// Helper functions
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleString('vi-VN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const getConfidenceColor = (confidence) => {
  if (confidence >= 90) return 'text-green-600';
  if (confidence >= 70) return 'text-yellow-600';
  return 'text-red-600';
};

export const getConfidenceBgColor = (confidence) => {
  if (confidence >= 90) return 'bg-green-100';
  if (confidence >= 70) return 'bg-yellow-100';
  return 'bg-red-100';
};
