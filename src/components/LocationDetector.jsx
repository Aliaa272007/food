import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import LocationDetailsModal from './LocationDetailsModal';
import './LocationDetector.css';

export default function LocationDetector({ onLocationDetected, onLocationUpdate }) {
  const { t, language } = useLanguage();
  const [userLocation, setUserLocation] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);

  const egyptianCities = [
    { name: 'القاهرة', nameEn: 'Cairo', lat: 30.0444, lng: 31.2357, governorate: 'القاهرة' },
    { name: 'الإسكندرية', nameEn: 'Alexandria', lat: 31.2001, lng: 29.9187, governorate: 'الإسكندرية' },
    { name: 'الجيزة', nameEn: 'Giza', lat: 30.0131, lng: 31.2089, governorate: 'الجيزة' },
    { name: 'شبرا الخيمة', nameEn: 'Shubra El Kheima', lat: 30.1333, lng: 31.3167, governorate: 'القليوبية' },
    { name: 'المنصورة', nameEn: 'Mansoura', lat: 30.8025, lng: 31.0185, governorate: 'الدقهلية' },
    { name: 'طنطا', nameEn: 'Tanta', lat: 30.7885, lng: 30.9985, governorate: 'الغربية' },
    { name: 'الأقصر', nameEn: 'Luxor', lat: 25.6872, lng: 32.6396, governorate: 'الأقصر' },
    { name: 'أسوان', nameEn: 'Aswan', lat: 24.0889, lng: 32.8998, governorate: 'أسوان' },
    { name: 'أسيوط', nameEn: 'Asyut', lat: 27.1785, lng: 31.1837, governorate: 'أسيوط' },
    { name: 'المنيا', nameEn: 'Minya', lat: 28.1099, lng: 30.7503, governorate: 'المنيا' },
    { name: 'السويس', nameEn: 'Suez', lat: 29.9737, lng: 32.5493, governorate: 'السويس' },
    { name: 'الإسماعيلية', nameEn: 'Ismailia', lat: 30.5940, lng: 32.2715, governorate: 'الإسماعيلية' },
    { name: 'كفر الشيخ', nameEn: 'Kafr El Sheikh', lat: 30.8404, lng: 30.9405, governorate: 'القليوبية' },
    { name: 'الدقهلية', nameEn: 'Daqahlia', lat: 31.0629, lng: 31.3821, governorate: 'الدقهلية' },
    { name: 'بني سويف', nameEn: 'Beni Suef', lat: 29.0744, lng: 31.0980, governorate: 'بني سويف' },
    { name: 'الفيوم', nameEn: 'Faiyum', lat: 29.3098, lng: 30.8428, governorate: 'الفيوم' },
    { name: 'قنا', nameEn: 'Qena', lat: 26.1561, lng: 32.7046, governorate: 'قنا' },
    { name: 'البحر الأحمر', nameEn: 'Red Sea', lat: 27.2574, lng: 33.5143, governorate: 'البحر الأحمر' },
    { name: 'الوادي الجديد', nameEn: 'New Valley', lat: 26.4897, lng: 31.8222, governorate: 'الوادي الجديد' },
    { name: 'مطروح', nameEn: 'Matrouh', lat: 31.3333, lng: 27.2233, governorate: 'مطروح' },
    { name: 'شمال سيناء', nameEn: 'North Sinai', lat: 30.3333, lng: 33.8000, governorate: 'شمال سيناء' },
    { name: 'جنوب سيناء', nameEn: 'South Sinai', lat: 29.3333, lng: 33.8000, governorate: 'جنوب سيناء' }
  ];

  useEffect(() => {
    // محاولة الحصول على موقع المستخدم تلقائياً
    if (navigator.geolocation) {
      setIsDetecting(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy
          };
          
          setUserLocation(location);
          setIsLoading(false);
          setIsDetecting(false);
          
          // إيجاد أقرب مدينة
          const nearestCity = findNearestCity(location.lat, location.lng);
          if (nearestCity) {
            onLocationDetected(nearestCity);
            onLocationUpdate && onLocationUpdate(nearestCity);
          }
        },
        (error) => {
          console.error('Error getting location:', error);
          setError(error.message);
          setIsLoading(false);
          setIsDetecting(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    } else {
      setError('Geolocation is not supported by this browser');
      setIsLoading(false);
    }
  }, []);

  const findNearestCity = (userLat, userLng) => {
    let nearestCity = null;
    let minDistance = Infinity;

    egyptianCities.forEach(city => {
      const distance = calculateDistance(userLat, userLng, city.lat, city.lng);
      if (distance < minDistance) {
        minDistance = distance;
        nearestCity = city;
      }
    });

    return nearestCity;
  };

  const calculateDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371; // نصف قطر الأرض بالكيلومتر
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    return distance;
  };

  const handleLocationDetected = (location) => {
    setUserLocation(location);
    // فتح صفحة التفاصيل عند اختيار الموقع
    if (location) {
      // هنا يمكن فتح صفحة التفاصيل في المستقبل
      console.log('Location selected:', location);
      // هنا يمكن فتح صفحة التفاصيل في المستقبل
      // مثال: window.open('/location-details', '_blank');
    }
  };

  const handleManualLocationSelect = (city) => {
    handleLocationDetected({ lat: city.lat, lng: city.lng });
    onLocationDetected(city);
    onLocationUpdate && onLocationUpdate(city);
    
    // فتح صفحة التفاصيل عند اختيار الموقع
    if (city) {
      console.log('Manual location selected:', city);
      // هنا يمكن فتح صفحة التفاصيل في المستقبل
      // مثال: window.open('/location-details', '_blank');
    }
  };

  const handleViewDetails = (location) => {
    setSelectedLocation(location);
    setShowLocationModal(true);
  };

  const handleCloseModal = () => {
    setShowLocationModal(false);
    setSelectedLocation(null);
  };

  const handleRefreshLocation = () => {
    setIsDetecting(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy
          };
          
          setUserLocation(location);
          setIsDetecting(false);
          
          const nearestCity = findNearestCity(location.lat, location.lng);
          if (nearestCity) {
            onLocationDetected(nearestCity);
            onLocationUpdate && onLocationUpdate(nearestCity);
          }
        },
        (error) => {
          console.error('Error refreshing location:', error);
          setError(error.message);
          setIsDetecting(false);
        }
      );
    }
  };

  return (
    <div className="location-detector">
      {isLoading ? (
        <div className="location-loading">
          <div className="loading-spinner"></div>
          <span>{language === 'ar' ? 'جاري تحديد موقعك...' : 'Detecting your location...'}</span>
        </div>
      ) : error ? (
        <div className="location-error">
          <span>📍</span>
          <span>{language === 'ar' ? 'لم يتم تحديد الموقع' : 'Location detection failed'}</span>
          <p>{error}</p>
        </div>
      ) : (
        <div className="location-content">
          <div className="location-info">
            <span className="location-icon">📍</span>
            <div className="location-details">
              <h4>
                {language === 'ar' ? 'موقعك الحالي' : 'Your Current Location'}
              </h4>
              <p>
                {userLocation ? (
                  <>
                    {language === 'ar' ? 'دقة:' : 'Accuracy:'} {userLocation.accuracy?.toFixed(0)}م
                  </>
                ) : (
                  language === 'ar' ? 'لم يتم تحديد الموقع بعد' : 'Location not detected yet'
                )}
              </p>
              <p className="coordinates">
                {userLocation ? (
                  <>
                    {userLocation.lat?.toFixed(4)}, {userLocation.lng?.toFixed(4)}
                  </>
                ) : (
                  language === 'ar' ? 'قيد التحديد...' : 'Detecting...'}
                )}
              </p>
            </div>
          </div>

          <div className="location-actions">
            <button 
              className="refresh-btn"
              onClick={handleRefreshLocation}
              disabled={isDetecting}
            >
              🔄 {language === 'ar' ? 'تحديث الموقع' : 'Refresh Location'}
            </button>
          </div>

          <div className="cities-grid">
            <h5>{language === 'ar' ? 'اختر مدينة قريبة' : 'Select Nearby City'}</h5>
            <div className="cities-list">
              {egyptianCities.map(city => (
                <button
                  key={city.name}
                  className={`city-btn ${userLocation && calculateDistance(userLocation.lat, userLocation.lng, city.lat, city.lng) < 50 ? 'nearby' : ''}`}
                  onClick={() => {
                    handleLocationDetected({ lat: city.lat, lng: city.lng });
                    handleViewDetails(city);
                  }}
                >
                  <div className="city-info">
                    <span className="city-name">{city.name}</span>
                    <span className="city-governorate">{city.governorate}</span>
                  </div>
                  {userLocation && (
                    <span className="city-distance">
                      {calculateDistance(userLocation.lat, userLocation.lng, city.lat, city.lng).toFixed(1)} كم
                    </span>
                  )}
                </div>
                </button>
              ))}
            </div>
          </div>

          <div className="location-actions">
            <button 
              className="refresh-btn"
              onClick={handleRefreshLocation}
              disabled={isDetecting}
            >
              🔄 {language === 'ar' ? 'تحديث الموقع' : 'Refresh Location'}
            </button>
          </div>
        </div>
      )}

      {/* نافذة التفاصيل */}
      {showLocationModal && selectedLocation && (
        <LocationDetailsModal 
          location={selectedLocation}
          isOpen={showLocationModal}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
