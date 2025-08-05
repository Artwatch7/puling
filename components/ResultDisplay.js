function ResultDisplay({ image, result, onReset }) {
  try {
    const [selectedFood, setSelectedFood] = React.useState(null);
    const canvasRef = React.useRef(null);

    React.useEffect(() => {
      if (image && result && canvasRef.current) {
        drawAnnotations();
      }
    }, [image, result]);

    const drawAnnotations = () => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.onload = () => {
        // 设置canvas尺寸
        const maxWidth = 600;
        const maxHeight = 400;
        let { width, height } = img;
        
        // 计算缩放比例
        const scaleX = maxWidth / width;
        const scaleY = maxHeight / height;
        const scale = Math.min(scaleX, scaleY, 1);
        
        const newWidth = width * scale;
        const newHeight = height * scale;
        
        canvas.width = newWidth;
        canvas.height = newHeight;
        
        // 绘制图片
        ctx.drawImage(img, 0, 0, newWidth, newHeight);
        
        // 绘制高嘌呤食物框 - 使用深红色
        if (result.highPurineFoods) {
          result.highPurineFoods.forEach(food => {
            if (food.coordinates) {
              const scaledCoords = {
                x: food.coordinates.x * scale,
                y: food.coordinates.y * scale,
                width: food.coordinates.width * scale,
                height: food.coordinates.height * scale
              };
              drawBoundingBox(ctx, scaledCoords, '#8b0000', 4);
            }
          });
        }
        
        // 绘制中嘌呤食物框 - 使用红色
        if (result.mediumPurineFoods) {
          result.mediumPurineFoods.forEach(food => {
            if (food.coordinates) {
              const scaledCoords = {
                x: food.coordinates.x * scale,
                y: food.coordinates.y * scale,
                width: food.coordinates.width * scale,
                height: food.coordinates.height * scale
              };
              drawBoundingBox(ctx, scaledCoords, '#ff0000', 3);
            }
          });
        }
      };
      
      img.crossOrigin = 'anonymous';
      img.src = image;
    };

    const drawBoundingBox = (ctx, coords, color, lineWidth) => {
      // 绘制填充矩形（半透明背景）
      ctx.fillStyle = color + '30';
      ctx.fillRect(coords.x, coords.y, coords.width, coords.height);
      
      // 绘制边框
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.strokeRect(coords.x, coords.y, coords.width, coords.height);
      
      // 绘制标签背景
      ctx.fillStyle = color;
      ctx.fillRect(coords.x, coords.y - 25, coords.width, 25);
    };

    return (
      <div className="max-w-6xl mx-auto" data-name="result-display" data-file="components/ResultDisplay.js">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">分析结果</h2>
          <button onClick={onReset} className="btn-secondary flex items-center space-x-2">
            <div className="icon-refresh-cw text-lg"></div>
            <span>重新分析</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 图片标注区域 */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">标注图片</h3>
            <div className="relative">
              <canvas
                ref={canvasRef}
                className="max-w-full h-auto rounded-lg border"
                style={{ maxHeight: '400px', objectFit: 'contain' }}
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-[#8b0000] bg-[#8b0000] bg-opacity-20 rounded-sm"></div>
                <span className="text-[#8b0000] font-medium">高嘌呤食物（深红色框）</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-[#ff0000] bg-[#ff0000] bg-opacity-20 rounded-sm"></div>
                <span className="text-[#ff0000] font-medium">中嘌呤食物（红色框）</span>
              </div>
            </div>
          </div>

          {/* 食物列表区域 */}
          <div className="space-y-6">
            {/* 高嘌呤食物 */}
            {result.highPurineFoods && result.highPurineFoods.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-[var(--high-purine-color)] mb-4 flex items-center">
                  <div className="icon-alert-triangle text-xl mr-2"></div>
                  高嘌呤食物（请谨慎食用）
                </h3>
                <div className="space-y-3">
                  {result.highPurineFoods.map((food, index) => (
                    <FoodCard key={index} food={food} type="high" />
                  ))}
                </div>
              </div>
            )}

            {/* 中嘌呤食物 */}
            {result.mediumPurineFoods && result.mediumPurineFoods.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-[var(--medium-purine-color)] mb-4 flex items-center">
                  <div className="icon-alert-circle text-xl mr-2"></div>
                  中嘌呤食物（请适量食用）
                </h3>
                <div className="space-y-3">
                  {result.mediumPurineFoods.map((food, index) => (
                    <FoodCard key={index} food={food} type="medium" />
                  ))}
                </div>
              </div>
            )}

            {/* 低嘌呤食物 */}
            {result.lowPurineFoods && result.lowPurineFoods.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-[var(--low-purine-color)] mb-4 flex items-center">
                  <div className="icon-check-circle text-xl mr-2"></div>
                  低嘌呤食物（可放心食用）
                </h3>
                <div className="space-y-3">
                  {result.lowPurineFoods.map((food, index) => (
                    <FoodCard key={index} food={food} type="low" />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ResultDisplay component error:', error);
    return null;
  }
}