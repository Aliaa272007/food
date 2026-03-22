import { useState } from 'react';
import './FoodImage.css';

const foodImages = {
  // وجبات دجاج
  'chicken-rice': [
    'https://images.unsplash.com/photo-1594222684763-4845ba8bc837?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop'
  ],
  // خبز ومخبوزات
  'bread-baked': [
    'https://images.unsplash.com/photo-1585471355969-987bd35d6042?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1549978236-0fc5944e4b8a?w=400&h=300&fit=crop'
  ],
  // خضروات
  'vegetables': [
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1540420770793-5e06a9418d59?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1590775401974-47b6c246620b?w=400&h=300&fit=crop'
  ],
  // فواكه
  'fruits': [
    'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1519996529931-28324d5a630e?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
  ],
  // أرز بالصلصة
  'rice-sauce': [
    'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1563379091339-03246960d5c7?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1536204320181-3d46c8c9c4b3?w=400&h=300&fit=crop'
  ],
  // مشروبات
  'beverages': [
    'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop'
  ]
};

export default function FoodImage({ category, type, className = '' }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  // تحديد الصور المناسبة حسب الفئة والنوع
  const getImageUrl = () => {
    if (type === 'وجبات دجاج وأرز' || type === 'Chicken and Rice Meals') {
      return foodImages['chicken-rice'][Math.floor(Math.random() * foodImages['chicken-rice'].length)];
    }
    if (type === 'خبز ومخبوزات' || type === 'Bread and Baked Goods') {
      return foodImages['bread-baked'][Math.floor(Math.random() * foodImages['bread-baked'].length)];
    }
    if (type === 'خضار طازج' || type === 'Fresh Vegetables') {
      return foodImages['vegetables'][Math.floor(Math.random() * foodImages['vegetables'].length)];
    }
    if (type === 'فواكه متنوعة' || type === 'Mixed Fruits') {
      return foodImages['fruits'][Math.floor(Math.random() * foodImages['fruits'].length)];
    }
    if (type === 'أرز بالصلصة' || type === 'Rice with Sauce') {
      return foodImages['rice-sauce'][Math.floor(Math.random() * foodImages['rice-sauce'].length)];
    }
    
    // صور افتراضية حسب الفئة
    const categoryMap = {
      'وجبات': foodImages['chicken-rice'][0],
      'meals': foodImages['chicken-rice'][0],
      'مخبوزات': foodImages['bread-baked'][0],
      'baked_goods': foodImages['bread-baked'][0],
      'خضروات': foodImages['vegetables'][0],
      'vegetables': foodImages['vegetables'][0],
      'فواكه': foodImages['fruits'][0],
      'fruits': foodImages['fruits'][0],
      'مشروبات': foodImages['beverages'][0],
      'beverages': foodImages['beverages'][0]
    };
    
    return categoryMap[category] || foodImages['chicken-rice'][0];
  };
  
  const imageUrl = getImageUrl();
  
  const handleImageLoad = () => {
    setImageLoaded(true);
  };
  
  const handleImageError = () => {
    setImageError(true);
  };
  
  return (
    <div className={`food-image-container ${className}`}>
      {!imageLoaded && !imageError && (
        <div className="image-placeholder">
          <div className="placeholder-spinner"></div>
          <span>🍽️</span>
        </div>
      )}
      
      {imageError ? (
        <div className="image-error">
          <span>📷</span>
          <p>صورة غير متوفرة</p>
        </div>
      ) : (
        <img
          src={imageUrl}
          alt={type}
          className={`food-image ${imageLoaded ? 'loaded' : ''}`}
          onLoad={handleImageLoad}
          onError={handleImageError}
          loading="lazy"
        />
      )}
      
      <div className="image-overlay">
        <span className="category-badge">
          {category === 'وجبات' || category === 'meals' ? '🍽️' :
           category === 'مخبوزات' || category === 'baked_goods' ? '🍞' :
           category === 'خضروات' || category === 'vegetables' ? '🥬' :
           category === 'فواكه' || category === 'fruits' ? '🍎' :
           category === 'مشروبات' || category === 'beverages' ? '🥤' : '📦'}
        </span>
      </div>
    </div>
  );
}

// مكون لعرض معرض الصور
export function FoodGallery({ images, className = '' }) {
  const [selectedImage, setSelectedImage] = useState(0);
  
  return (
    <div className={`food-gallery ${className}`}>
      <div className="main-image">
        <FoodImage category="general" type={images[selectedImage]} className="gallery-main" />
      </div>
      
      {images.length > 1 && (
        <div className="thumbnail-list">
          {images.map((image, index) => (
            <button
              key={index}
              className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
              onClick={() => setSelectedImage(index)}
            >
              <FoodImage category="general" type={image} className="gallery-thumbnail" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
