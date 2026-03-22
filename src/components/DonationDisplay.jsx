import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import CountdownTimer from './CountdownTimer';
import FoodImage from './FoodImage';
import './DonationDisplay.css';

export default function DonationDisplay({ donations, currentUser, onRequestDonation, userLocation }) {
  const { t, language } = useLanguage();
  const [filteredDonations, setFilteredDonations] = useState([]);
  const [sortBy, setSortBy] = useState('nearest'); // nearest, newest, expiry

  useEffect(() => {
    let filtered = [...donations];
    
    // فلترة التبرعات القريبة من المستخدم
    if (userLocation && sortBy === 'nearest') {
      filtered = filtered
        .map(donation => ({
          ...donation,
          distance: calculateDistance(donation.location, userLocation)
        }))
        .sort((a, b) => a.distance - b.distance);
    } else if (sortBy === 'newest') {
      filtered = filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === 'expiry') {
      filtered = filtered.sort((a, b) => new Date(a.expiryDate + ' ' + a.expiryTime) - new Date(b.expiryDate + ' ' + b.expiryTime));
    }
    
    setFilteredDonations(filtered);
  }, [donations, userLocation, sortBy]);

  const calculateDistance = (donationLocation, userLocation) => {
    if (!userLocation || !donationLocation) return Infinity;
    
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
    
    const cityCoords = cities[donationLocation] || cities['القاهرة'];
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

  const handleRequestDonation = (donation) => {
    if (!currentUser) {
      alert(language === 'ar' ? 'يجب تسجيل الدخول أولاً' : 'Please login first');
      return;
    }
    
    onRequestDonation(donation);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'available':
        return <span className="status-badge available">{language === 'ar' ? 'متاح' : 'Available'}</span>;
      case 'reserved':
        return <span className="status-badge reserved">{language === 'ar' ? 'محجوز' : 'Reserved'}</span>;
      case 'completed':
        return <span className="status-badge completed">{language === 'ar' ? 'تم الاستلام' : 'Completed'}</span>;
      default:
        return null;
    }
  };

  return (
    <div className="donation-display">
      <div className="display-header">
        <h2>{language === 'ar' ? '🍽️ التبرعات المتاحة' : '🍽️ Available Donations'}</h2>
        <div className="sort-controls">
          <label>{language === 'ar' ? 'ترتيب حسب:' : 'Sort by:'}</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="nearest">{language === 'ar' ? 'الأقرب لي' : 'Nearest to me'}</option>
            <option value="newest">{language === 'ar' ? 'الأحدث' : 'Newest'}</option>
            <option value="expiry">{language === 'ar' ? 'الأقرب للانتهاء' : 'Expiring soon'}</option>
          </select>
        </div>
      </div>

      <div className="donations-grid">
        {filteredDonations.map(donation => (
          <div key={donation.id} className="donation-card">
            <div className="donation-image">
              <FoodImage 
                category={donation.foodType} 
                type={donation.type} 
                className="food-image"
              />
              {donation.image && (
                <img src={donation.image} alt={donation.type} className="custom-image" />
              )}
            </div>
            
            <div className="donation-content">
              <div className="donation-header">
                <h3>{donation.type}</h3>
                <div className="donation-meta">
                  {getStatusBadge(donation.status)}
                  {userLocation && donation.distance && (
                    <span className="distance-badge">
                      📍 {donation.distance.toFixed(1)} كم
                    </span>
                  )}
                </div>
              </div>

              <div className="donation-details">
                <div className="detail-row">
                  <span className="detail-icon">🍽️</span>
                  <span className="detail-text">{donation.type}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-icon">📦</span>
                  <span className="detail-text">{donation.quantity}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-icon">📍</span>
                  <span className="detail-text">{donation.location}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-icon">⏰</span>
                  <span className="detail-text">
                    {language === 'ar' ? 'ينتهي:' : 'Expires:'} {donation.expiryDate} {donation.expiryTime}
                  </span>
                </div>
                {donation.description && (
                  <div className="detail-row description">
                    <span className="detail-icon">📝</span>
                    <span className="detail-text">{donation.description}</span>
                  </div>
                )}
              </div>

              <div className="donation-timer">
                <CountdownTimer 
                  expiryDate={donation.expiryDate} 
                  expiryTime={donation.expiryTime}
                />
              </div>

              <div className="donation-actions">
                <button
                  className="request-btn"
                  onClick={() => handleRequestDonation(donation)}
                  disabled={donation.status !== 'available'}
                >
                  {donation.status === 'available' 
                    ? (language === 'ar' ? 'طلب الاستلام' : 'Request Pickup')
                    : donation.status === 'reserved'
                    ? (language === 'ar' ? 'محجوز' : 'Reserved')
                    : (language === 'ar' ? 'تم الاستلام' : 'Completed')
                  }
                </button>
              </div>

              <div className="donation-donor">
                <span className="donor-label">{language === 'ar' ? 'المتبرع:' : 'Donor:'}</span>
                <span className="donor-name">{donation.donor}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredDonations.length === 0 && (
        <div className="no-donations">
          <span className="no-donations-icon">🍽️</span>
          <h3>{language === 'ar' ? 'لا توجد تبرعات متاحة' : 'No available donations'}</h3>
          <p>{language === 'ar' ? 'حاول مرة أخرى لاحقاً' : 'Try again later'}</p>
        </div>
      )}
    </div>
  );
}
