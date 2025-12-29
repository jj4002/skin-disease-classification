import React, { useState, useCallback, useMemo } from 'react';
import { useHistory, formatDate, getConfidenceColor, getConfidenceBgColor } from '../hooks/useHistory';
import { Link } from 'react-router-dom';
import ResultCard from './ResultCard';

const History = () => {
  const {
    history,
    isLoading,
    removeFromHistory,
    clearHistory,
    searchHistory,
    getHistoryStats,
    exportHistory,
    importHistory
  } = useHistory();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedResult, setSelectedResult] = useState(null);
  const [showStats, setShowStats] = useState(false);
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('newest'); // newest, oldest, confidence
  const [viewMode, setViewMode] = useState('grid'); // grid, list
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  // Lọc và sắp xếp kết quả
  const processedHistory = useMemo(() => {
    // Lọc theo search term
    let filtered = searchHistory(searchTerm);

    // Lọc theo type
    filtered = filtered.filter(item => {
      switch (filterType) {
        case 'recent':
          const oneWeekAgo = new Date();
          oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
          return new Date(item.timestamp) > oneWeekAgo;
        case 'high-confidence':
          return item.confidence >= 90;
        case 'ensemble':
          return item.modelUsed === 'ensemble';
        case 'single':
          return item.modelUsed !== 'ensemble';
        default:
          return true;
      }
    });

    // Sắp xếp
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'oldest':
          return new Date(a.timestamp) - new Date(b.timestamp);
        case 'confidence':
          return b.confidence - a.confidence;
        case 'disease':
          return a.disease.localeCompare(b.disease);
        default: // newest
          return new Date(b.timestamp) - new Date(a.timestamp);
      }
    });

    return filtered;
  }, [searchHistory, searchTerm, filterType, sortBy]);

  // Xử lý import file
  const handleImportFile = useCallback((event) => {
    const file = event.target.files[0];
    if (file) {
      importHistory(file)
        .then((count) => {
          alert(`Đã import thành công ${count} kết quả!`);
        })
        .catch((error) => {
          alert(`Lỗi import: ${error.message}`);
        });
    }
    event.target.value = ''; // Reset input
  }, [importHistory]);

  // Confirm xóa toàn bộ lịch sử
  const handleClearHistory = useCallback(() => {
    if (window.confirm('Bạn có chắc chắn muốn xóa toàn bộ lịch sử? Hành động này không thể hoàn tác.')) {
      clearHistory();
    }
  }, [clearHistory]);

  const stats = getHistoryStats();

  // Confirm delete item
  const confirmDelete = useCallback((item) => {
    setDeleteConfirm(item);
  }, []);

  const executeDelete = useCallback(() => {
    if (deleteConfirm) {
      removeFromHistory(deleteConfirm.id);
      setDeleteConfirm(null);
    }
  }, [deleteConfirm, removeFromHistory]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="flex items-center justify-center pt-32">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
            <p className="text-gray-600 text-lg">Đang tải lịch sử chẩn đoán...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header với gradient background */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-blue-100 mb-6">
            <Link to="/" className="hover:text-white transition-colors">Trang chủ</Link>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 111.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
            <Link to="/chan-doan" className="hover:text-white transition-colors">Chẩn đoán</Link>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 111.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
            <span className="text-white font-medium">Lịch sử</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="lg:w-2/3 mb-6 lg:mb-0">
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mr-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-4xl lg:text-5xl font-bold mb-2">
                    Lịch sử chẩn đoán
                  </h1>
                  <p className="text-xl text-blue-100 mb-4">
                    Quản lý và theo dõi kết quả chẩn đoán AI của bạn
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:w-1/3 lg:text-right">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="text-3xl font-bold mb-1">{stats.totalTests}</div>
                <div className="text-blue-100 text-sm">Tổng số chẩn đoán</div>
                <div className="mt-3 text-right">
                  <div className="text-lg font-semibold">{stats.averageConfidence}%</div>
                  <div className="text-blue-100 text-xs">Độ tin cậy trung bình</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        {/* Control Panel */}
        <div className="bg-white rounded-2xl shadow-xl border-0 p-6 mb-8">
          {/* Quick Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Quản lý lịch sử</h2>
              <p className="text-gray-600">Tìm kiếm, lọc và sắp xếp các kết quả chẩn đoán</p>
            </div>
            <div className="flex items-center space-x-3 mt-4 sm:mt-0">
              <button
                onClick={() => setShowStats(!showStats)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  showStats 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                📊 {showStats ? 'Ẩn thống kê' : 'Xem thống kê'}
              </button>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                  className="p-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                  title={`Chuyển sang ${viewMode === 'grid' ? 'dạng danh sách' : 'dạng lưới'}`}
                >
                  {viewMode === 'grid' ? (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"/>
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Stats Panel */}
          {showStats && (
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-6 border border-blue-100">
              <h3 className="font-bold text-gray-800 mb-4 text-lg">📊 Thống kê chi tiết</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                  <div className="text-3xl font-bold text-blue-600 mb-1">{stats.totalTests}</div>
                  <div className="text-sm text-gray-600">Tổng số test</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                  <div className="text-3xl font-bold text-green-600 mb-1">{stats.averageConfidence}%</div>
                  <div className="text-sm text-gray-600">Độ tin cậy TB</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                  <div className="text-3xl font-bold text-purple-600 mb-1">
                    {Object.keys(stats.diseaseCount).length}
                  </div>
                  <div className="text-sm text-gray-600">Loại bệnh</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                  <div className="text-3xl font-bold text-orange-600 mb-1">
                    {Object.keys(stats.modelUsageCount).length}
                  </div>
                  <div className="text-sm text-gray-600">Model sử dụng</div>
                </div>
              </div>
              
              {/* Disease Distribution */}
              {Object.keys(stats.diseaseCount).length > 0 && (
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h4 className="font-semibold text-gray-800 mb-3">Phân bố loại bệnh</h4>
                  <div className="space-y-2">
                    {Object.entries(stats.diseaseCount)
                      .sort(([,a], [,b]) => b - a)
                      .slice(0, 5)
                      .map(([disease, count]) => (
                      <div key={disease} className="flex items-center justify-between">
                        <span className="text-sm text-gray-700 truncate">{disease}</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-20 h-2 bg-gray-200 rounded-full">
                            <div 
                              className="h-2 bg-blue-500 rounded-full transition-all"
                              style={{ width: `${(count / stats.totalTests) * 100}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-500 w-8">{count}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Search and Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {/* Search Box */}
            <div className="lg:col-span-2 relative">
              <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"/>
              </svg>
              <input
                type="text"
                placeholder="Tìm kiếm theo tên bệnh, tên file..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/>
                  </svg>
                </button>
              )}
            </div>

            {/* Filter Dropdown */}
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            >
              <option value="all">📋 Tất cả</option>
              <option value="recent">⏰ 7 ngày gần đây</option>
              <option value="high-confidence">⭐ Độ tin cậy cao (≥90%)</option>
              <option value="ensemble">🤖 Ensemble AI</option>
              <option value="single">🔬 Model đơn lẻ</option>
            </select>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            >
              <option value="newest">📅 Mới nhất</option>
              <option value="oldest">🕰️ Cũ nhất</option>
              <option value="confidence">📊 Độ tin cậy</option>
              <option value="disease">🏥 Tên bệnh</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span className="font-medium">{processedHistory.length}</span>
              <span>kết quả</span>
              {searchTerm || filterType !== 'all' ? (
                <>
                  <span>từ</span>
                  <span className="font-medium">{history.length}</span>
                  <span>tổng cộng</span>
                </>
              ) : null}
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={exportHistory}
                disabled={history.length === 0}
                className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd"/>
                </svg>
                Export
              </button>
              
              <label className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors">
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 4.414V15a1 1 0 11-2 0V4.414L7.707 5.707a1 1 0 01-1.414 0z" clipRule="evenodd"/>
                </svg>
                Import
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImportFile}
                  className="hidden"
                />
              </label>
              
              <button
                onClick={handleClearHistory}
                disabled={history.length === 0}
                className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" clipRule="evenodd"/>
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
                </svg>
                Xóa tất cả
              </button>
            </div>
          </div>
        </div>

        {/* History Results */}
        {processedHistory.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {history.length === 0 ? 'Chưa có lịch sử chẩn đoán' : 'Không tìm thấy kết quả'}
              </h3>
              <p className="text-gray-600 mb-6">
                {history.length === 0 
                  ? 'Thực hiện chẩn đoán đầu tiên để bắt đầu xây dựng lịch sử y tế của bạn'
                  : 'Thử điều chỉnh bộ lọc hoặc từ khóa tìm kiếm để tìm thấy kết quả mong muốn'
                }
              </p>
              {history.length === 0 && (
                <Link
                  to="/chan-doan"
                  className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Bắt đầu chẩn đoán
                </Link>
              )}
            </div>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
            {processedHistory.map((item) => (
              viewMode === 'grid' ? (
                <div key={item.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-0 overflow-hidden group">
                  <div className="p-6">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`w-4 h-4 rounded-full ${getConfidenceBgColor(item.confidence)} ring-2 ring-white shadow-sm`}></div>
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900 text-lg leading-tight mb-1">{item.disease}</h3>
                          <p className="text-sm text-gray-500">{formatDate(item.timestamp)}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${
                          item.confidence >= 90 ? 'bg-green-100 text-green-800' :
                          item.confidence >= 70 ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {item.confidence}%
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center text-sm text-gray-600">
                        <svg className="w-4 h-4 mr-2 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm0 2v8h12V6H4z" clipRule="evenodd"/>
                        </svg>
                        <span className="truncate">{item.fileName}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <svg className="w-4 h-4 mr-2 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                        <span>{item.winning_model_display || item.modelUsed || 'Ensemble AI'}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <svg className="w-4 h-4 mr-2 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                        </svg>
                        <span>{item.modelUsed === 'ensemble' ? 'Ensemble AI' : 'Model đơn lẻ'}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setSelectedResult(item)}
                        className="flex-1 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Xem chi tiết
                      </button>
                      <button
                        onClick={() => confirmDelete(item)}
                        className="px-3 py-2 bg-gray-100 text-gray-600 text-sm rounded-lg hover:bg-red-100 hover:text-red-600 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" clipRule="evenodd"/>
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 flex-1">
                      <div className={`w-3 h-3 rounded-full ${getConfidenceBgColor(item.confidence)}`}></div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{item.disease}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                          <span>{formatDate(item.timestamp)}</span>
                          <span>•</span>
                          <span>{item.fileName}</span>
                          <span>•</span>
                          <span>{item.winning_model_display || item.modelUsed || 'Ensemble'}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        item.confidence >= 90 ? 'bg-green-100 text-green-800' :
                        item.confidence >= 70 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {item.confidence}%
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setSelectedResult(item)}
                          className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Chi tiết
                        </button>
                        <button
                          onClick={() => confirmDelete(item)}
                          className="px-3 py-2 text-gray-400 hover:text-red-600 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" clipRule="evenodd"/>
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            ))}
          </div>
        )}

        {/* Modals */}
        {selectedResult && (
          <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-2xl">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Chi tiết kết quả chẩn đoán</h3>
                  <p className="text-sm text-gray-600 mt-1">{formatDate(selectedResult.timestamp)}</p>
                </div>
                <button
                  onClick={() => setSelectedResult(null)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/>
                  </svg>
                </button>
              </div>
              <div className="p-6">
                <ResultCard result={selectedResult} className="shadow-none border-0" />
                <div className="mt-6 bg-gray-50 rounded-xl p-6">
                  <h4 className="font-bold text-gray-900 mb-4">Thông tin metadata</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Thời gian lưu:</span>
                        <span className="font-medium text-gray-900">{formatDate(selectedResult.savedAt || selectedResult.timestamp)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">ID kết quả:</span>
                        <span className="font-mono text-xs text-gray-900">{selectedResult.id}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Tên file:</span>
                        <span className="font-medium text-gray-900 truncate ml-2">{selectedResult.fileName}</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Loại AI:</span>
                        <span className="font-medium text-gray-900">{selectedResult.modelUsed === 'ensemble' ? 'Ensemble AI' : 'Single Model'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Model chính:</span>
                        <span className="font-medium text-gray-900">{selectedResult.winning_model_display || selectedResult.modelUsed || 'N/A'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Độ tin cậy:</span>
                        <span className={`font-bold ${getConfidenceColor(selectedResult.confidence)}`}>{selectedResult.confidence}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto bg-red-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" clipRule="evenodd"/>
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Xóa kết quả chẩn đoán?</h3>
                <p className="text-gray-600 mb-2">{deleteConfirm.disease}</p>
                <p className="text-sm text-gray-500 mb-6">Hành động này không thể hoàn tác</p>
                <div className="flex space-x-3">
                  <button
                    onClick={() => setDeleteConfirm(null)}
                    className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Hủy bỏ
                  </button>
                  <button
                    onClick={executeDelete}
                    className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        
      </div>
      <footer className="bg-gray-900 text-white py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  <div className="col-span-1 md:col-span-2">
                    <h3 className="text-xl font-bold mb-4">AI Chẩn Đoán Bệnh Da Liễu</h3>
                    <p className="text-gray-400 mb-4">
                      Hệ thống AI tiên tiến giúp chẩn đoán các bệnh da liễu với độ chính xác cao, 
                      hỗ trợ bác sĩ và bệnh nhân trong việc phát hiện sớm và điều trị kịp thời.
                    </p>
                    <div className="flex space-x-4">
                      <a href="#" className="text-gray-400 hover:text-white transition-colors">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                        </svg>
                      </a>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold mb-4">Chức năng</h4>
                    <ul className="space-y-2 text-gray-400">
                      <li><a href="/chan-doan" className="hover:text-white transition-colors">Chẩn đoán AI</a></li>
                      <li><a href="/" className="hover:text-white transition-colors">Thư viện bệnh</a></li>
                      <li><a href="/do-tin-cay" className="hover:text-white transition-colors">Độ tin cậy</a></li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold mb-4">Hỗ trợ</h4>
                    <ul className="space-y-2 text-gray-400">
                      <li><Link to="/about" className="hover:text-white transition-colors">Về chúng tôi</Link></li>
                      <li><a href="#" className="hover:text-white transition-colors">Liên hệ</a></li>
                      <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                      <li><a href="#" className="hover:text-white transition-colors">Hướng dẫn</a></li>
                    </ul>
                  </div>
                </div>
                
                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                  <p>© 2024 AI Chẩn Đoán Bệnh Da Liễu. Được phát triển với React, Vite và Tailwind CSS.</p>
                </div>
              </div>
            </footer>
    </div>
  );
};

export default History;
