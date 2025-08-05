function FoodCard({ food, type }) {
  try {
    const getCardClass = () => {
      switch (type) {
        case 'high': return 'food-card high-purine';
        case 'medium': return 'food-card medium-purine';
        case 'low': return 'food-card low-purine';
        default: return 'food-card';
      }
    };

    const getIcon = () => {
      switch (type) {
        case 'high': return 'alert-triangle';
        case 'medium': return 'alert-circle';
        case 'low': return 'check-circle';
        default: return 'info';
      }
    };

    const getIconColor = () => {
      switch (type) {
        case 'high': return 'text-[var(--high-purine-color)]';
        case 'medium': return 'text-[var(--medium-purine-color)]';
        case 'low': return 'text-[var(--low-purine-color)]';
        default: return 'text-gray-500';
      }
    };

    return (
      <div className={getCardClass()} data-name="food-card" data-file="components/FoodCard.js">
        <div className="flex items-start space-x-3">
          <div className={`${getIconColor()} mt-1`}>
            <div className={`icon-${getIcon()} text-lg`}></div>
          </div>
          
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-gray-900">{food.name}</h4>
              <span className="text-sm font-medium text-gray-700 bg-gray-100 px-2 py-1 rounded">
                {food.purineValue} mg/100g
              </span>
            </div>
            
            {food.description && (
              <p className="text-sm text-gray-600 leading-relaxed">{food.description}</p>
            )}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('FoodCard component error:', error);
    return null;
  }
}