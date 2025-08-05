class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-4">We're sorry, but something unexpected happened.</p>
            <button
              onClick={() => window.location.reload()}
              className="btn btn-black"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  try {
    const [currentStep, setCurrentStep] = React.useState('upload'); // upload, analyzing, result
    const [uploadedImage, setUploadedImage] = React.useState(null);
    const [analysisResult, setAnalysisResult] = React.useState(null);
    const [error, setError] = React.useState(null);

    const handleImageUpload = async (file) => {
      try {
        setError(null);
        setCurrentStep('analyzing');
        setUploadedImage(URL.createObjectURL(file));
        
        const result = await analyzeImageWithAI(file);
        setAnalysisResult(result);
        setCurrentStep('result');
      } catch (err) {
        console.error('分析失败:', err);
        setError('哎呀，模型开小差了，请稍后再试或换张图片吧');
        setCurrentStep('upload');
      }
    };

    const handleReset = () => {
      setCurrentStep('upload');
      setUploadedImage(null);
      setAnalysisResult(null);
      setError(null);
    };

    return (
      <div className="min-h-screen bg-gray-50" data-name="app" data-file="app.js">
        <Header />
        
        <main className="container mx-auto px-4 py-8">
          {error && (
            <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              <div className="flex items-center">
                <div className="icon-alert-circle text-xl mr-2"></div>
                <span>{error}</span>
              </div>
            </div>
          )}

          {currentStep === 'upload' && (
            <UploadArea onImageUpload={handleImageUpload} />
          )}

          {currentStep === 'analyzing' && (
            <LoadingSpinner />
          )}

          {currentStep === 'result' && analysisResult && (
            <ResultDisplay 
              image={uploadedImage}
              result={analysisResult}
              onReset={handleReset}
            />
          )}
        </main>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);