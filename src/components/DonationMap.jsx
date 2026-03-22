import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './DonationMap.css';

export default function DonationMap({ donations, userLocation, currentUser, onRequestDonation }) {
  const { t, language } = useLanguage();
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);
  const [markers, setMarkers] = useState([]);
  const [selectedDonation, setSelectedDonation] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    foodType: 'all',
    status: 'available',
    distance: 10,
    rating: 0
  });

  // محاكاة Google Maps API
  useEffect(() => {
    if (!mapRef.current) return;

    // إنشاء خريطة بسيطة باستخدام CSS و JavaScript
    const mapContainer = mapRef.current;
    const newMap = {
      center: userLocation || { lat: 30.0444, lng: 31.2357 },
      zoom: 12,
      container: mapContainer
    };

    setMap(newMap);
  }, [userLocation]);

  // إضافة العلامات على الخريطة
  useEffect(() => {
    if (!map || !donations.length) return;

    const newMarkers = donations
      .filter(donation => {
        if (filters.foodType !== 'all' && donation.type !== filters.foodType) return false;
        if (filters.status !== 'all' && donation.status !== filters.status) return false;
        if (filters.rating > 0 && (donation.rating || 0) < filters.rating) return false;
        
        const distance = calculateDistance(donation.location, map.center);
        return distance <= filters.distance;
      })
      .map(donation => ({
        id: donation.id,
        position: getCityCoordinates(donation.location),
        donation: donation,
        distance: calculateDistance(donation.location, map.center)
      }));

    setMarkers(newMarkers);
  }, [map, donations, filters]);

  const getCityCoordinates = (cityName) => {
    const cities = {
      'القاهرة': { lat: 30.0444, lng: 31.2357 },
      'الإسكندرية': { lat: 31.2001, lng: 29.9187 },
      'الجيزة': { lat: 30.0131, lng: 31.2089 },
      'الدقهلية': { lat: 31.0629, lng: 31.3821 },
      'الغربية': { lat: 30.7885, lng: 30.9985 },
      'الشرقية': { lat: 30.5878, lng: 31.4969 },
      'المنوفية': { lat: 30.9667, lng: 31.0000 },
      'القليوبية': { lat: 30.1975, lng: 31.2294 },
      'البحيرة': { lat: 31.2001, lng: 30.4187 },
      'كفر الشيخ': { lat: 31.1107, lng: 30.9385 },
      'الأقصر': { lat: 25.6872, lng: 32.6396 },
      'أسوان': { lat: 24.0889, lng: 32.8998 },
      'أسيوط': { lat: 27.1785, lng: 31.1837 },
      'سوهاج': { lat: 26.5530, lng: 31.6945 },
      'المنيا': { lat: 28.1099, lng: 30.7503 },
      'بني سويف': { lat: 29.0744, lng: 31.0980 },
      'الفيوم': { lat: 29.3098, lng: 30.8428 },
      'السويس': { lat: 29.9737, lng: 32.5493 },
      'الإسماعيلية': { lat: 30.5940, lng: 32.2715 },
      'بورسعيد': { lat: 31.2001, lng: 32.5187 },
      'دمياط': { lat: 31.4165, lng: 31.8133 },
      'شمال سيناء': { lat: 30.3333, lng: 33.8000 },
      'جنوب سيناء': { lat: 29.3333, lng: 33.8000 },
      'البحر الأحمر': { lat: 27.2574, lng: 33.5143 },
      'الوادي الجديد': { lat: 26.4897, lng: 31.8222 },
      'مطروح': { lat: 31.3333, lng: 27.2233 }
    };
    return cities[cityName] || cities['القاهرة'];
  };

  const calculateDistance = (donationLocation, userLocation) => {
    if (!userLocation || !donationLocation) return Infinity;
    
    const cityCoords = getCityCoordinates(donationLocation);
    const lat1 = userLocation.lat;
    const lng1 = userLocation.lng;
    const lat2 = cityCoords.lat;
    const lng2 = cityCoords.lng;
    
    const R = 6371; // نصف قطر الأرض بالكيلومتر
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'available': return '#28a745';
      case 'reserved': return '#ffc107';
      case 'completed': return '#6c757d';
      default: return '#6c757d';
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={`star ${i <= rating ? 'filled' : ''}`}>
          ⭐
        </span>
      );
    }
    return stars;
  };

  const handleMarkerClick = (marker) => {
    setSelectedDonation(marker.donation);
  };

  const handleRequestDonation = (donation) => {
    if (!currentUser) {
      alert(language === 'ar' ? 'يجب تسجيل الدخول أولاً' : 'Please login first');
      return;
    }
    
    onRequestDonation(donation);
    setSelectedDonation(null);
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="donation-map">
      {/* رأس الخريطة */}
      <div className="map-header">
        <div className="header-content">
          <h2>{language === 'ar' ? '🗺️ خريطة التبرعات' : '🗺️ Donation Map'}</h2>
          <p>{language === 'ar' ? 'اكتشف التبرعات القريبة منك' : 'Discover donations near you'}</p>
        </div>
        
        <div className="header-actions">
          <button 
            className="filter-toggle-btn"
            onClick={() => setShowFilters(!showFilters)}
          >
            🔍 {language === 'ar' ? 'فلترة' : 'Filter'}
            {Object.values(filters).filter(v => v !== 'all' && v !== 0 && v !== 10).length > 0 && (
              <span className="filter-count">
                {Object.values(filters).filter(v => v !== 'all' && v !== 0 && v !== 10).length}
              </span>
            )}
          </button>
          
          <div className="map-stats">
            <span className="stat-item">
              📍 {markers.length} {language === 'ar' ? 'تبرع' : 'donations'}
            </span>
            {userLocation && (
              <span className="stat-item">
                🏠 {language === 'ar' ? 'موقعك' : 'Your location'}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* فلترة البحث */}
      {showFilters && (
        <div className="filters-panel">
          <div className="filter-row">
            <div className="filter-group">
              <label>{language === 'ar' ? 'نوع الطعام' : 'Food Type'}</label>
              <select 
                value={filters.foodType}
                onChange={(e) => handleFilterChange('foodType', e.target.value)}
              >
                <option value="all">{language === 'ar' ? 'الكل' : 'All'}</option>
                <option value="rice_meat">{language === 'ar' ? 'أرز ودجاج' : 'Rice & Chicken'}</option>
                <option value="pasta">{language === 'ar' ? 'باستا' : 'Pasta'}</option>
                <option value="vegetables">{language === 'ar' ? 'خضروات' : 'Vegetables'}</option>
                <option value="fruits">{language === 'ar' ? 'فواكه' : 'Fruits'}</option>
                <option value="bread">{language === 'ar' ? 'خبز' : 'Bread'}</option>
                <option value="meals">{language === 'ar' ? 'وجبات جاهزة' : 'Ready Meals'}</option>
                <option value="sweets">{language === 'ar' ? 'حلويات' : 'Sweets'}</option>
                <option value="dairy">{language === 'ar' ? 'منتجات ألبان' : 'Dairy'}</option>
                <option value="other">{language === 'ar' ? 'أخرى' : 'Other'}</option>
              </select>
            </div>

            <div className="filter-group">
              <label>{language === 'ar' ? 'الحالة' : 'Status'}</label>
              <select 
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
              >
                <option value="all">{language === 'ar' ? 'الكل' : 'All'}</option>
                <option value="available">{language === 'ar' ? 'متاح' : 'Available'}</option>
                <option value="reserved">{language === 'ar' ? 'محجوز' : 'Reserved'}</option>
                <option value="completed">{language === 'ar' ? 'مكتمل' : 'Completed'}</option>
              </select>
            </div>

            <div className="filter-group">
              <label>{language === 'ar' ? 'المسافة (كم)' : 'Distance (km)'}</label>
              <select 
                value={filters.distance}
                onChange={(e) => handleFilterChange('distance', parseInt(e.target.value))}
              >
                <option value="5">{language === 'ar' ? '5 كم' : '5 km'}</option>
                <option value="10">{language === 'ar' ? '10 كم' : '10 km'}</option>
                <option value="20">{language === 'ar' ? '20 كم' : '20 km'}</option>
                <option value="50">{language === 'ar' ? '50 كم' : '50 km'}</option>
                <option value="100">{language === 'ar' ? '100 كم' : '100 km'}</option>
              </select>
            </div>

            <div className="filter-group">
              <label>{language === 'ar' ? 'التقييم الأدنى' : 'Min Rating'}</label>
              <div className="rating-filter">
                {[0, 1, 2, 3, 4, 5].map(rating => (
                  <button
                    key={rating}
                    className={`rating-btn ${rating === filters.rating ? 'active' : ''}`}
                    onClick={() => handleFilterChange('rating', rating)}
                  >
                    {rating === 0 ? (
                      <span>{language === 'ar' ? 'الكل' : 'All'}</span>
                    ) : (
                      <span>⭐ {rating}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* الخريطة */}
      <div className="map-container">
        <div ref={mapRef} className="map">
          {/* محاكاة الخريطة */}
          <div className="map-background">
            <div className="map-grid"></div>
            <div className="map-overlay">
              {/* موقع المستخدم */}
              {userLocation && (
                <div 
                  className="user-location-marker"
                  style={{
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  <div className="user-pulse"></div>
                  <span className="user-icon">🏠</span>
                </div>
              )}
              
              {/* علامات التبرعات */}
              {markers.map((marker, index) => {
                const angle = (index * 360 / markers.length) * Math.PI / 180;
                const radius = 100 + (index % 3) * 50;
                const x = 50 + radius * Math.cos(angle) / 5;
                const y = 50 + radius * Math.sin(angle) / 5;
                
                return (
                  <div
                    key={marker.id}
                    className="donation-marker"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                    onClick={() => handleMarkerClick(marker)}
                  >
                    <div 
                      className="marker-dot"
                      style={{ backgroundColor: getStatusColor(marker.donation.status) }}
                    ></div>
                    <span className="marker-icon">🍽️</span>
                    {marker.donation.rating && (
                      <div className="marker-rating">
                        {marker.donation.rating}⭐
                      </div>
                    )}
                    <div className="marker-distance">
                      {marker.distance.toFixed(1)} كم
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* لوحة التحكم بالخريطة */}
        <div className="map-controls">
          <button className="control-btn zoom-in">+</button>
          <button className="control-btn zoom-out">−</button>
          <button className="control-btn center">🎯</button>
        </div>

        {/* وسيلة الإيضاح */}
        <div className="map-legend">
          <div className="legend-title">{language === 'ar' ? 'الحالة' : 'Status'}</div>
          <div className="legend-items">
            <div className="legend-item">
              <span className="legend-color" style={{ backgroundColor: '#28a745' }}></span>
              <span>{language === 'ar' ? 'متاح' : 'Available'}</span>
            </div>
            <div className="legend-item">
              <span className="legend-color" style={{ backgroundColor: '#ffc107' }}></span>
              <span>{language === 'ar' ? 'محجوز' : 'Reserved'}</span>
            </div>
            <div className="legend-item">
              <span className="legend-color" style={{ backgroundColor: '#6c757d' }}></span>
              <span>{language === 'ar' ? 'مكتمل' : 'Completed'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* نافذة تفاصيل التبرع */}
      {selectedDonation && (
        <div className="donation-popup">
          <div className="popup-header">
            <h3>{selectedDonation.type}</h3>
            <button 
              className="close-popup"
              onClick={() => setSelectedDonation(null)}
            >
              ✕
            </button>
          </div>
          
          <div className="popup-content">
            <div className="popup-image">
              {selectedDonation.image ? (
                <img src={selectedDonation.image} alt={selectedDonation.type} />
              ) : (
                <div className="placeholder-image">🍽️</div>
              )}
              {selectedDonation.rating && (
                <div className="image-rating">
                  {renderStars(selectedDonation.rating)}
                </div>
              )}
            </div>
            
            <div className="popup-details">
              <div className="detail-item">
                <span className="detail-icon">🍽️</span>
                <span className="detail-text">{selectedDonation.type}</span>
              </div>
              <div className="detail-item">
                <span className="detail-icon">📦</span>
                <span className="detail-text">{selectedDonation.quantity}</span>
              </div>
              <div className="detail-item">
                <span className="detail-icon">📍</span>
                <span className="detail-text">{selectedDonation.location}</span>
              </div>
              <div className="detail-item">
                <span className="detail-icon">⏰</span>
                <span className="detail-text">
                  {language === 'ar' ? 'ينتهي:' : 'Expires:'} {selectedDonation.expiryDate} {selectedDonation.expiryTime}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-icon">👤</span>
                <span className="detail-text">{selectedDonation.donor}</span>
              </div>
              {selectedDonation.description && (
                <div className="detail-item description">
                  <span className="detail-icon">📝</span>
                  <span className="detail-text">{selectedDonation.description}</span>
                </div>
              )}
            </div>
            
            <div className="popup-actions">
              <button
                className="request-btn"
                onClick={() => handleRequestDonation(selectedDonation)}
                disabled={selectedDonation.status !== 'available'}
              >
                {selectedDonation.status === 'available' 
                  ? (language === 'ar' ? 'طلب الاستلام' : 'Request Pickup')
                  : selectedDonation.status === 'reserved'
                  ? (language === 'ar' ? 'محجوز' : 'Reserved')
                  : (language === 'ar' ? 'تم الاستلام' : 'Completed')
                }
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
