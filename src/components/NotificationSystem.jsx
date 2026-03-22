import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './NotificationSystem.css';

export default function NotificationSystem({ currentUser, donations, userLocation }) {
  const { t, language } = useLanguage();
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    if (!currentUser) return;

    const newNotifications = [];
    
    // فحص التبرعات القريبة
    donations.forEach(donation => {
      if (donation.status === 'available' && userLocation) {
        const distance = calculateDistance(donation.location, userLocation);
        
        // إشعار للتبرعات القريبة جدًا
        if (distance < 5) {
          newNotifications.push({
            id: `nearby-${donation.id}`,
            type: 'nearby',
            title: language === 'ar' ? 'تبرع قريب جداً!' : 'Very nearby donation!',
            message: language === 'ar' 
              ? `${donation.type} متاح على بعد ${distance.toFixed(1)} كم فقط!`
              : `${donation.type} available only ${distance.toFixed(1)} km away!`,
            donation: donation,
            timestamp: new Date(),
            priority: 'high'
          });
        }
        
        // إشعار للتبرعات التي ستنتهي قريباً
        const expiryTime = new Date(`${donation.expiryDate} ${donation.expiryTime}`);
        const now = new Date();
        const timeUntilExpiry = expiryTime - now;
        const hoursUntilExpiry = timeUntilExpiry / (1000 * 60 * 60);
        
        if (hoursUntilExpiry < 2 && hoursUntilExpiry > 0) {
          newNotifications.push({
            id: `expiring-${donation.id}`,
            type: 'expiring',
            title: language === 'ar' ? 'سينتهي قريباً!' : 'Expiring soon!',
            message: language === 'ar' 
              ? `${donation.type} سينتهي خلال ${Math.floor(hoursUntilExpiry)} ساعات!`
              : `${donation.type} expires in ${Math.floor(hoursUntilExpiry)} hours!`,
            donation: donation,
            timestamp: new Date(),
            priority: 'high'
          });
        }
      }
    });

    // إشعار للطلبات الجديدة
    donations.forEach(donation => {
      if (donation.requests) {
        donation.requests.forEach(request => {
          if (request.userId === currentUser.id && request.status === 'approved') {
            newNotifications.push({
              id: `approved-${donation.id}`,
              type: 'approved',
              title: language === 'ar' ? 'تم الموافقة على طلبك!' : 'Request approved!',
              message: language === 'ar' 
                ? `المتبرع وافق على طلبك لاستلام ${donation.type}`
                : `Donor approved your request for ${donation.type}`,
              donation: donation,
              timestamp: new Date(),
              priority: 'medium'
            });
          }
        });
      }
    });

    setNotifications(newNotifications);
  }, [donations, userLocation, currentUser]);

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

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'nearby':
        return '📍';
      case 'expiring':
        return '⏰';
      case 'approved':
        return '✅';
      case 'rejected':
        return '❌';
      default:
        return '🔔';
    }
  };

  const getNotificationColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#dc3545';
      case 'medium':
        return '#ffc107';
      case 'low':
        return '#28a745';
      default:
        return '#6c757d';
    }
  };

  const markAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="notification-system">
      {/* زر الإشعارات */}
      <button 
        className="notification-toggle"
        onClick={() => setShowNotifications(!showNotifications)}
      >
        <span className="notification-icon">🔔</span>
        {unreadCount > 0 && (
          <span className="notification-badge">{unreadCount}</span>
        )}
      </button>

      {/* قائمة الإشعارات */}
      {showNotifications && (
        <div className="notification-dropdown">
          <div className="notification-header">
            <h3>{language === 'ar' ? 'الإشعارات' : 'Notifications'}</h3>
            {notifications.length > 0 && (
              <button 
                className="clear-all-btn"
                onClick={clearAllNotifications}
              >
                {language === 'ar' ? 'مسح الكل' : 'Clear All'}
              </button>
            )}
          </div>

          <div className="notification-list">
            {notifications.length === 0 ? (
              <div className="no-notifications">
                <span className="no-notifications-icon">🔔</span>
                <p>{language === 'ar' ? 'لا توجد إشعارات' : 'No notifications'}</p>
              </div>
            ) : (
              notifications.map(notification => (
                <div 
                  key={notification.id}
                  className={`notification-item ${notification.read ? 'read' : 'unread'}`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div 
                    className="notification-indicator"
                    style={{ backgroundColor: getNotificationColor(notification.priority) }}
                  >
                    <span className="notification-type-icon">
                      {getNotificationIcon(notification.type)}
                    </span>
                  </div>
                  
                  <div className="notification-content">
                    <div className="notification-title">{notification.title}</div>
                    <div className="notification-message">{notification.message}</div>
                    <div className="notification-time">
                      {new Date(notification.timestamp).toLocaleString(language === 'ar' ? 'ar-EG' : 'en-US')}
                    </div>
                  </div>
                  
                  {!notification.read && (
                    <div className="unread-dot"></div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
