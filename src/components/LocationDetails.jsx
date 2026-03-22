import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './LocationDetails.css';

export default function LocationDetails({ location, onClose }) {
  const { t, language } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const [weather, setWeather] = useState(null);
  const [localTime, setLocalTime] = useState('');
  const [nearbyPlaces, setNearbyPlaces] = useState([]);

  const locationDetails = {
    'القاهرة': {
      name: 'القاهرة',
      nameEn: 'Cairo',
      description: language === 'ar' 
        ? 'عاصمة مصر ومركزها الثقافي والتجاري' 
        : 'Capital of Egypt and its cultural and commercial center',
      population: '20 مليون نسمة',
      area: '3,085 كم²',
      attractions: ['الأهرامات', 'برج العرب', 'خان الخليلي', 'المتحف المصري', 'سوق خان الخليلي', 'مول الحسين', 'القلعة', 'الزمالك'],
      food: language === 'ar' 
        ? 'الكشري، الفلافل، المقلقية، الفول، الطاجن، البقلاوة، الكنافة، الحلويات المصرية' 
        : 'Koshary, Ful Medames, Taameya, Fatta, Mahshi, Konafa, Basbousa, Egyptian sweets',
      climate: 'حار صيفي، معتدل شتاء',
      image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&h=400&fit=crop'
    },
    'الإسكندرية': {
      name: 'الإسكندرية',
      nameEn: 'Alexandria',
      description: language === 'ar' 
        ? 'عروس الإسكندرية الساحلية وميناء أجمل في العالم' 
        : 'Pearl of the Mediterranean and one of the most beautiful cities in the world',
      population: '5 مليون نسمة',
      area: '2,679 كم²',
      attractions: ['قصر قايتباي', 'مكتبة الإسكندرية', 'مكتبة الإسكندرية الجديدة', 'المتحف الوطني', 'مكتبة الإسكندرية', 'سوق الإسكندرية'],
      food: language === 'ar' 
        ? 'السمك والمشروخات، الكبدة، السمك، السمبوسك، الفسيخ، الحلويات الإسكندرية' 
        : 'Sambousak, Mahshi, Kebda, Fatta, Fessikh, Egyptian sweets',
      climate: 'مناخر معتدل صيفي',
      image: 'https://images.unsplash.com/photo-1549216240-2d1ec7ab7445?w=800&h=400&fit=crop'
    },
    'الجيزة': {
      name: 'الجيزة',
      nameEn: 'Giza',
      description: language === 'ar' 
        ? 'مدينة الأهرامات وأبو الهول ومركز سياحي عظيم' 
        : 'City of the Pyramids, Sphinx, and the great Saqqara necropolis',
      population: '9 مليون نسمة',
      area: '1,853 كم²',
      attractions: ['الأهرامات', 'أبو الهول', 'متحف الجيزة', 'منطقة الأهرامات', 'مدرسة هندسة'],
      food: language === 'ar' 
        ? 'الكبدة الجيزة، الفطير، الحواوشي، المحمرة، الممباركية' 
        : 'Giza bread, Fatta, Hawawshi, Mahshi, Mombaraya',
      climate: 'حار جاف جدًا',
      image: 'https://images.unsplash.com/photo-1571019368484-2d1ec7ab7445?w=800&h=400&fit=crop'
    },
    'الأقصر': {
      name: 'الأقصر',
      nameEn: 'Luxor',
      description: language === 'ar' 
        ? 'مدينة الألفية ومركز تجارة العالم القديم' 
        : 'City of palaces and ancient world trade center',
      population: '1 مليون نسمة',
      area: '1,200 كم²',
      attractions: ['معبد الأقصر', 'معبد قايتباي', 'وادي الملوك', 'قصر النيل', 'سوق الأقصر', 'مقبرة أمنحوت'],
      food: language === 'ar' 
        ? 'الملوخية، العدس، الحلويات، التمر الهندي، البقلاوة بالعسل، الكنافة' 
        : 'Maloukhiya, Dates, Halva, Baklava, Egyptian sweets',
      climate: 'صحراء جافة',
      image: 'https://images.unsplash.com/photo-1571019368484-2d1ec7ab7445?w=800&h=400&fit=crop'
    },
    'أسوان': {
      name: 'أسوان',
      nameEn: 'Aswan',
      description: language === 'ar' 
        ? 'مدينة الجمال والصناعات التقليدية' 
        : 'City of beauty and textile industries',
      population: '1.5 مليون نسمة',
      area: '1,678 كم²',
      attractions: ['معبد أسوان', 'مقبرة أسوان', 'مسجد أسوان', 'سوق أسوان', 'متحف أسوان'],
      food: language === 'ar' 
        ? 'الصناعات التقليدية، الملابس، المنسوجات، الأقمشة، الطرب' 
        : 'Textiles, clothing, embroidery, Aswan crafts',
      climate: 'دافي جدًا',
      image: 'https://images.unsplash.com/photo-1587816477258-2d1ec7ab7445?w=800&h=400&fit=crop'
    },
    'الأقصر': {
      name: 'الأقصر',
      nameEn: 'Luxor',
      description: language === 'ar' 
        ? 'مدينة الأقصر الأثرية ومركز السياحة العالمي' 
        : 'Ancient city of temples and world tourism center',
      population: '0.5 مليون نسمة',
      area: '417 كم²',
      attractions: ['معبد الأقصر', 'كرنك', 'وادي الملوك', 'مقبرة الأقصر', 'سوق الأقصر'],
      food: language === 'ar' 
        ? 'التمور الهندي، الحلويات، الكنافة، الخبز، الفطير، المخبوزات' 
        : 'Dates, sweets, bread, pastries, Khobz, Mahshi',
      climate: 'صحراء جدًا',
      image: 'https://images.unsplash.com/photo-1571019368484-2d1ec7ab7445?w=800&h=400&fit=crop'
    }
  };

  useEffect(() => {
    setIsLoading(true);
    
    // محاكاة جلب بيانات الطقس والوقت المحلي
    setTimeout(() => {
      const mockWeather = {
        temperature: language === 'ar' ? '28°م' : '28°C',
        condition: language === 'ar' ? 'مشمس' : 'Sunny',
        humidity: language === 'ar' ? '45%' : '45%',
        windSpeed: language === 'ar' ? '15 كم/ساعة' : '15 km/h'
      };
      
      const mockNearbyPlaces = [
        { name: language === 'ar' ? 'مطعم شعبي' : 'Sharm El Sheikh', distance: '15 كم' },
        { name: language === 'ar' ? 'مرسى علم' : 'Marsa Matruh', distance: '25 كم' },
        { name: language === 'ar' ? 'الغردقة' : 'El Gouna', distance: '30 كم' },
        { name: language === 'ar' ? 'العين السخنة' : 'Hurghada', distance: '45 كم' }
      ];
      
      setWeather(mockWeather);
      setLocalTime(new Date().toLocaleTimeString(language === 'ar' ? 'ar-EG' : 'en-US'));
      setNearbyPlaces(mockNearbyPlaces);
      setIsLoading(false);
    }, 1500);
  }, [location]);

  const getWeatherIcon = () => {
    switch (weather?.condition) {
      case 'مشمس':
        return '☀️';
      case 'مشمس جزئي':
        return '⛅';
      case 'غائم':
        return '☁️';
      case 'مطر':
        return '🌧️';
      case 'مطر':
        return '🌦️';
      default:
        return '🌤️';
    }
  };

  return (
    <div className="location-details-modal">
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <div className="location-info">
              <div className="location-icon">
                <span style={{ fontSize: '2rem' }}>
                  {locationDetails[location]?.icon || '📍'}
                </span>
              </div>
              <div className="location-text">
                <h2>{locationDetails[location]?.name}</h2>
                <h3>{locationDetails[location]?.nameEn}</h3>
                <p className="location-description">
                  {locationDetails[location]?.description}
                </p>
              </div>
            </div>
            <button className="close-btn" onClick={onClose}>✕</button>
          </div>

          <div className="modal-body">
            <div className="info-grid">
              {/* معلومات أساسية */}
              <div className="info-card">
                <h4>{language === 'ar' ? 'معلومات أساسية' : 'Basic Information'}</h4>
                <div className="info-item">
                  <span className="info-label">{language === 'ar' ? 'السكان' : 'Population'}</span>
                  <span className="info-value">{locationDetails[location]?.population}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">{language === 'ar' ? 'المساحة' : 'Area'}</span>
                  <span className="info-value">{locationDetails[location]?.area}</span>
                </div>
              </div>

              {/* الطقس */}
              <div className="info-card">
                <h4>{language === 'ar' ? 'الطقس حالياً' : 'Current Weather'}</h4>
                {isLoading ? (
                  <div className="loading-spinner"></div>
                ) : (
                  <div className="weather-display">
                    <div className="weather-main">
                      <span className="weather-icon">{getWeatherIcon()}</span>
                      <span className="weather-temp">{weather?.temperature}</span>
                    </div>
                    <div className="weather-details">
                      <div className="weather-item">
                        <span className="weather-label">{language === 'ar' ? 'الحالة' : 'Condition'}</span>
                        <span className="weather-value">{weather?.condition}</span>
                      </div>
                      <div className="weather-item">
                        <span className="weather-label">{language === 'ar' ? 'الرطوبة' : 'Humidity'}</span>
                        <span className="weather-value">{weather?.humidity}</span>
                      </div>
                      <div className="weather-item">
                        <span className="weather-label">{language === 'ar' ? 'الرياح' : 'Wind'}</span>
                        <span className="weather-value">{weather?.windSpeed}</span>
                      </div>
                    </div>
                  </div>
                  <div className="local-time">
                    <span className="time-label">{language === 'ar' ? 'الوقت المحلي' : 'Local Time'}</span>
                    <span className="time-value">{localTime}</span>
                  </div>
                )}
              </div>

              {/* الأماكن القريبة */}
              <div className="info-card">
                <h4>{language === 'ar' ? 'الأماكن القريبة' : 'Nearby Places'}</h4>
                <div className="nearby-list">
                  {nearbyPlaces.map((place, index) => (
                    <div key={index} className="nearby-item">
                      <span className="place-icon">📍</span>
                      <div className="place-info">
                        <span className="place-name">{place.name}</span>
                        <span className="place-distance">{place.distance}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* المعالم السياحية */}
              <div className="info-card">
                <h4>{language === 'ar' ? 'أهم المعالم' : 'Top Attractions'}</h4>
                <div className="attractions-list">
                  {locationDetails[location]?.attractions?.slice(0, 3).map((attraction, index) => (
                    <div key={index} className="attraction-item">
                      <span className="attraction-icon">🏛️</span>
                      <span className="attraction-name">{attraction}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* الطعام الشهير */}
              <div className="info-card">
                <h4>{language === 'ar' ? 'الطعام الشهير' : 'Famous Food'}</h4>
                <div className="food-list">
                  {locationDetails[location]?.food?.slice(0, 4).map((food, index) => (
                    <div key={index} className="food-item">
                      <span className="food-icon">🍽️</span>
                      <span className="food-name">{food}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* المناخ */}
              <div className="info-card">
                <h4>{language === 'ar' ? 'المناخ' : 'Climate'}</h4>
                <div className="climate-info">
                  <span className="climate-icon">{getWeatherIcon()}</span>
                  <span className="climate-text">{locationDetails[location]?.climate}</span>
                </div>
              </div>
            </div>

            {/* صورة المدينة */}
            <div className="city-image-section">
              <img 
                src={locationDetails[location]?.image} 
                alt={locationDetails[location]?.name}
                className="city-image"
              />
              <div className="image-overlay">
                <span className="image-caption">{locationDetails[location]?.name}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
