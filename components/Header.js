function Header() {
  try {
    return (
      <header className="bg-white shadow-sm border-b" data-name="header" data-file="components/Header.js">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[var(--primary-color)] rounded-lg flex items-center justify-center">
                <div className="icon-scan text-xl text-white"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">食安识嘌呤</h1>
                <p className="text-sm text-gray-600">智能食物嘌呤含量分析工具</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-[var(--high-purine-color)] rounded"></div>
                <span>高嘌呤 >150mg/100g</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-[var(--medium-purine-color)] rounded"></div>
                <span>中嘌呤 50-150mg/100g</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-[var(--low-purine-color)] rounded"></div>
                <span>低嘌呤 少于50mg/100g</span>
              </div>
            </div>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}