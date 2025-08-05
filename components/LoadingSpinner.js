function LoadingSpinner() {
  try {
    return (
      <div className="max-w-2xl mx-auto text-center" data-name="loading-spinner" data-file="components/LoadingSpinner.js">
        <div className="bg-white rounded-xl shadow-lg p-12">
          <div className="flex flex-col items-center">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-gray-200 border-t-[var(--primary-color)] rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="icon-scan text-xl text-[var(--primary-color)]"></div>
              </div>
            </div>
            
            <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-2">正在分析中...</h3>
            <p className="text-gray-600 mb-4">AI正在识别食物并分析嘌呤含量</p>
            
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <div className="icon-clock text-lg"></div>
              <span>演示模式 - 预计需要 2-3 秒</span>
            </div>
            
            <div className="mt-4 p-3 bg-blue-50 rounded-lg text-xs text-blue-600">
              <div className="flex items-center space-x-2">
                <div className="icon-info text-sm"></div>
                <span>当前为演示模式，展示模拟分析结果</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('LoadingSpinner component error:', error);
    return null;
  }
}