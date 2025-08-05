function UploadArea({ onImageUpload }) {
  try {
    const [dragActive, setDragActive] = React.useState(false);
    const fileInputRef = React.useRef(null);

    const handleDrag = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.type === "dragenter" || e.type === "dragover") {
        setDragActive(true);
      } else if (e.type === "dragleave") {
        setDragActive(false);
      }
    };

    const handleDrop = (e) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);
      
      const files = e.dataTransfer.files;
      if (files && files[0]) {
        handleFile(files[0]);
      }
    };

    const handleFileInput = (e) => {
      const files = e.target.files;
      if (files && files[0]) {
        handleFile(files[0]);
      }
    };

    const handleFile = (file) => {
      if (file && file.type.startsWith('image/')) {
        onImageUpload(file);
      } else {
        alert('请选择有效的图片文件（JPG、PNG、WEBP）');
      }
    };

    const openFileDialog = () => {
      fileInputRef.current?.click();
    };

    const openCamera = () => {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.capture = 'environment';
        input.onchange = handleFileInput;
        input.click();
      } else {
        alert('您的设备不支持摄像头功能');
      }
    };

    return (
      <div className="max-w-2xl mx-auto" data-name="upload-area" data-file="components/UploadArea.js">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">分析食物嘌呤含量</h2>
          <p className="text-lg text-gray-600">上传食物照片，快速获取嘌呤含量分析报告</p>
        </div>

        <div
          className={`upload-area ${dragActive ? 'border-[var(--primary-color)] bg-emerald-50' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <div className="icon-upload text-2xl text-gray-400"></div>
            </div>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-2">上传食物照片</h3>
            <p className="text-gray-600 mb-6">拖拽图片到此处，或点击选择文件</p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={openFileDialog}
                className="btn-primary flex items-center space-x-2"
              >
                <div className="icon-folder text-lg"></div>
                <span>选择文件</span>
              </button>
              
              <button
                onClick={openCamera}
                className="btn-secondary flex items-center space-x-2"
              >
                <div className="icon-camera text-lg"></div>
                <span>拍照</span>
              </button>
            </div>
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileInput}
              className="hidden"
            />
          </div>
        </div>

        <div className="mt-6 text-sm text-gray-500 text-center">
          <p>支持 JPG、PNG、WEBP 格式，文件大小不超过 10MB</p>
        </div>
      </div>
    );
  } catch (error) {
    console.error('UploadArea component error:', error);
    return null;
  }
}