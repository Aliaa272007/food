import { useState } from 'react';
import './EnhancedBanner.css';
import FoodImage from './FoodImage';

const bannerImages = [
  'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1200&h=400&fit=crop&auto=format'
];

export default function EnhancedBanner({ language, onAddDonation, onViewDonations, isLoggedIn }) {
  const [isLoaded, setIsLoaded] = useState(false);
  
  // استخدام صورة ثابتة فقط
  const staticImageUrl = bannerImages[0];
  
  const handleImageLoad = () => {
    setIsLoaded(true);
  };
  
  return (
    <div className="enhanced-banner">
      <div className="banner-background">
        <img
          src={staticImageUrl}
          alt="Food Donation Banner"
          className={`banner-bg-image ${isLoaded ? 'loaded' : ''}`}
          onLoad={handleImageLoad}
        />
        
        <div className="banner-overlay"></div>
      </div>
      
      <div className="banner-content">
        <div className="banner-text">
          <h1 className="banner-title">
            {language === 'ar' ? 'شارك طعامك وساعد غيرك' : 'Share Your Food and Help Others'}
          </h1>
          <p className="banner-subtitle">
            {language === 'ar' 
              ? 'لا تدع الطعام يذهب سدى، ساعد المحتاجين في مجتمعك' 
              : 'Don\'t let food go to waste, help those in need in your community'
            }
          </p>
        </div>
        
        <div className="banner-stats">
          <div className="stat-item">
            <div className="stat-icon">🍽️</div>
            <div className="stat-content">
              <div className="stat-number">1,200+</div>
              <div className="stat-label">
                {language === 'ar' ? 'وجبة متبرعة' : 'Meals Donated'}
              </div>
            </div>
          </div>
          
          <div className="stat-item">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <div className="stat-number">350+</div>
              <div className="stat-label">
                {language === 'ar' ? 'مستفيد' : 'Beneficiaries'}
              </div>
            </div>
          </div>
          
          <div className="stat-item">
            <div className="stat-icon">🌍</div>
            <div className="stat-content">
              <div className="stat-number">15+</div>
              <div className="stat-label">
                {language === 'ar' ? 'مدينة' : 'Cities'}
              </div>
            </div>
          </div>
        </div>
        
        <div className="banner-actions">
          <button 
            className="banner-btn primary"
            onClick={onAddDonation}
          >
            <span className="btn-icon">➕</span>
            <span className="btn-text">
              {language === 'ar' ? 'إضافة تبرع' : 'Add Donation'}
            </span>
          </button>
          
          <button 
            className="banner-btn secondary"
            onClick={onViewDonations}
          >
            <span className="btn-icon">👁️</span>
            <span className="btn-text">
              {language === 'ar' ? 'عرض التبرعات' : 'View Donations'}
            </span>
          </button>
        </div>
      </div>
      
      {/* تم إزالة مؤشرات الشرائح لأن الصورة ثابتة */}
      
      {/* تم إزالة قسم المميزات من البانر ونقله لمكون منفصل */}
    </div>
  );
}
