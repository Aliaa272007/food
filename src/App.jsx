import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import LoginForm from './components/LoginForm';
import GoogleAuth from './components/GoogleAuth';
import DonationForm from './components/DonationForm';
import ClothingDonationForm from './components/ClothingDonationForm';
import DonationDisplay from './components/DonationDisplay';
import DonationMap from './components/DonationMap';
import RatingSystem from './components/RatingSystem';
import LocationDetector from './components/LocationDetector';
import TrustFeatures from './components/TrustFeatures';
import NotificationSystem from './components/NotificationSystem';
import './App.css';

function AppContent() {
  const { t, language, changeLanguage } = useLanguage();
  const { isDarkMode, toggleTheme } = useTheme();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showAddDonation, setShowAddDonation] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showClothingDonation, setShowClothingDonation] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const [showGoogleAuth, setShowGoogleAuth] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [showRatings, setShowRatings] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [donations, setDonations] = useState([]);
  const [ratings, setRatings] = useState({});
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // جلب البيانات من localStorage أو البدء بقائمة فارغة
    const savedDonations = localStorage.getItem('donations');
    const savedRatings = localStorage.getItem('ratings');
    const savedUser = localStorage.getItem('currentUser');
    const savedNotifications = localStorage.getItem('notifications');
    
    if (savedDonations) {
      setDonations(JSON.parse(savedDonations));
    }
    
    if (savedRatings) {
      setRatings(JSON.parse(savedRatings));
    }
    
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
    
    if (savedNotifications) {
      setNotifications(JSON.parse(savedNotifications));
    }
  }, []);

  // حفظ البيانات عند التغيير
  useEffect(() => {
    if (donations.length > 0) {
      localStorage.setItem('donations', JSON.stringify(donations));
    }
  }, [donations]);

  useEffect(() => {
    if (Object.keys(ratings).length > 0) {
      localStorage.setItem('ratings', JSON.stringify(ratings));
    }
  }, [ratings]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    }
  }, [currentUser]);

  useEffect(() => {
    if (notifications.length > 0) {
      localStorage.setItem('notifications', JSON.stringify(notifications));
    }
  }, [notifications]);

  // إضافة إشعار تجريبي للتوضيح
  useEffect(() => {
    if (notifications.length === 0) {
      const testNotification = {
        id: Date.now(),
        type: 'welcome',
        title: language === 'ar' ? '🎉 مرحباً بك!' : '🎉 Welcome!',
        message: language === 'ar' 
          ? 'مرحباً بك في Meals of Mercy: Charity Donate. يمكنك الآن إضافة التبرعات ومساعدة المحتاجين!' 
          : 'Welcome to Meals of Mercy: Charity Donate. You can now add donations and help those in need!',
        timestamp: new Date().toISOString(),
        read: false
      };
      setNotifications([testNotification]);
    }
  }, []);

  const onRateDonation = (donationId, rating, review) => {
    setRatings(prev => ({
      ...prev,
      [donationId]: { rating, review, timestamp: new Date().toISOString() }
    }));
  };

  const handleLocationDetected = (location) => {
    setUserLocation(location);
  };

  const calculateDistance = (donationLocation, userLocation) => {
    if (!userLocation || !donationLocation) return Infinity;
    
    // قائمة المدن المصرية مع إحداثيات
    const cities = {
      'القاهرة': { lat: 30.0444, lng: 31.2357 },
      'الإسكندرية': { lat: 31.2001, lng: 29.9187 },
      'الجيزة': { lat: 30.0131, lng: 31.2089 },
      'شبرا الخيمة': { lat: 30.1333, lng: 31.3167 },
      'المنصورة': { lat: 30.8025, lng: 31.0185 },
      'طنطا': { lat: 30.7885, lng: 30.9985 },
      'الأقصر': { lat: 25.6872, lng: 32.6396 },
      'أسيوط': { lat: 27.1785, lng: 31.1837 },
      'المنيا': { lat: 28.1099, lng: 30.7503 },
      'السويس': { lat: 29.9737, lng: 32.5493 },
      'الإسماعيلية': { lat: 30.5940, lng: 32.2715 },
      'كفر الشيخ': { lat: 30.8404, lng: 30.9405 },
      'الدقهلية': { lat: 31.0629, lng: 31.3821 },
      'بني سويف': { lat: 29.0744, lng: 31.0980 },
      'الفيوم': { lat: 29.3098, lng: 30.8428 },
      'قنا': { lat: 26.1561, lng: 32.7046 },
      'أسوان': { lat: 24.0889, lng: 32.8998 },
      'البحر الأحمر': { lat: 27.2574, lng: 33.5143 },
      'الوادي الجديد': { lat: 26.4897, lng: 31.8222 },
      'مطروح': { lat: 31.3333, lng: 27.2233 },
      'شمال سيناء': { lat: 30.3333, lng: 33.8000 },
      'جنوب سيناء': { lat: 29.3333, lng: 33.8000 }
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
    const distance = R * c;
    return distance;
  };

  const filteredDonations = activeFilter === t('all') 
    ? donations 
    : donations.filter(d => d.category === activeFilter);

  // ترتيب التبرعات حسب المسافة من المستخدم
  const sortedDonations = userLocation 
    ? [...filteredDonations].sort((a, b) => {
        const distanceA = calculateDistance(a.location, userLocation);
        const distanceB = calculateDistance(b.location, userLocation);
        return distanceA - distanceB;
      })
    : filteredDonations;

  const handleLogin = (userData) => {
    setCurrentUser(userData);
    setIsLoggedIn(true);
    setShowLogin(false);
    setShowGoogleAuth(false);
    localStorage.setItem('currentUser', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem('currentUser');
  };

  const handleAddClothingDonation = (newDonation) => {
    setDonations([newDonation, ...donations]);
    alert(language === 'ar' ? 'تم إضافة تبرع الملابس بنجاح!' : 'Clothing donation added successfully!');
  };

  const handleAddDonation = (newDonation) => {
    setDonations([newDonation, ...donations]);
    
    // إضافة إشعار جديد
    const newNotification = {
      id: Date.now(),
      type: 'new_donation',
      title: language === 'ar' ? 'تبرع جديد!' : 'New Donation!',
      message: language === 'ar' 
        ? `تم إضافة تبرع جديد: ${newDonation.type}` 
        : `New donation added: ${newDonation.type}`,
      timestamp: new Date().toISOString(),
      read: false
    };
    
    setNotifications([newNotification, ...notifications]);
    alert(language === 'ar' ? 'تم إضافة التبرع بنجاح!' : 'Donation added successfully!');
  };

  const handleRequestDonation = (id) => {
    if (!isLoggedIn) {
      setShowGoogleAuth(true);
      return;
    }
    
    const donation = donations.find(d => d.id === id);
    if (donation.status === 'محجوز') {
      alert(language === 'ar' ? 'هذا التبرع محجوز بالفعل' : 'This donation is already reserved');
      return;
    }
    
    // تحديث حالة التبرع وإضافة معلومات المستلم
    const updatedDonation = {
      ...donation,
      status: 'محجوز',
      recipientId: currentUser.id,
      recipientName: currentUser.name,
      recipientEmail: currentUser.email,
      requestedAt: new Date().toISOString()
    };
    
    setDonations(donations.map(d => d.id === id ? updatedDonation : d));
    alert(language === 'ar' ? `تم إرسال طلب الاستلام للتبرع: ${donation.type}` : `Pickup request sent for donation: ${donation.type}`);
  };

  const handleRatingSubmit = (ratingData) => {
    setRatings(prev => ({
      ...prev,
      [ratingData.donationId]: [
        ...(prev[ratingData.donationId] || []),
        ratingData
      ]
    }));
    
    // تحديث حالة التبرع إلى مكتمل بعد التقييم
    setDonations(prev => prev.map(donation => 
      donation.id === ratingData.donationId 
        ? { ...donation, status: 'مكتمل' }
        : donation
    ));
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'available':
        return <span className="status-badge available">{t('available')}</span>;
      case 'reserved':
        return <span className="status-badge reserved">{t('reserved')}</span>;
      case 'completed':
        return <span className="status-badge completed">{t('completed')}</span>;
      default:
        return null;
    }
  };

  if (showLogin && !isLoggedIn) {
    return (
      <div className="app">
        <LoginForm 
          onLogin={handleLogin} 
          onSwitchToGoogleAuth={() => setShowGoogleAuth(true)}
          onSwitchToRegister={() => alert(language === 'ar' ? 'صفحة التسجيل قيد التطوير' : 'Registration page under development')}
        />
      </div>
    );
  }

  if (showGoogleAuth && !isLoggedIn) {
    return (
      <div className="app">
        <GoogleAuth onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <div className={`app ${isDarkMode ? 'dark-mode' : ''} ${language === 'en' ? 'ltr' : ''}`}>
      {/* الشريط العلوي */}
      <nav className="navbar">
        <div className="navbar-brand">
          <div className="app-logo">
            <span>🍽️</span>
          </div>
          <span className="app-name">{language === 'ar' ? 'Meals of Mercy: Charity Donate' : 'Meals of Mercy: Charity Donate'}</span>
        </div>
        <ul className="navbar-menu">
          <li>{t('home')}</li>
          <li>{t('donations')}</li>
          <li onClick={() => setShowAddDonation(true)}><span style={{fontSize: '1.2rem', marginRight: '0.5rem'}}>🍽️</span>{t('addDonation')}</li>
          <li onClick={() => setShowClothingDonation(true)}><span style={{fontSize: '1.2rem', marginRight: '0.5rem'}}>👕</span>{t('addClothingDonation')}</li>
          <li onClick={() => setShowMap(true)}><span style={{fontSize: '1.2rem', marginRight: '0.5rem'}}>🗺️</span>{language === 'ar' ? 'خريطة التبرعات' : 'Donation Map'}</li>
          <li onClick={() => setShowRatings(true)}><span style={{fontSize: '1.2rem', marginRight: '0.5rem'}}>⭐</span>{language === 'ar' ? 'التقييمات' : 'Ratings'}</li>
          <li onClick={() => setShowGoogleAuth(true)}><span style={{fontSize: '1.2rem', marginRight: '0.5rem'}}>🔑</span>{language === 'ar' ? 'تسجيل الدخول' : 'Login'}</li>
          <li onClick={() => setShowLogin(true)}><span style={{fontSize: '1.2rem', marginRight: '0.5rem'}}>👤</span>{language === 'ar' ? 'تسجيل دخول تقليدي' : 'Traditional Login'}</li>
          <li>{t('myPlan')}</li>
        </ul>
        <div className="navbar-actions">
          <div className="lang-theme-toggle">
            <button 
              className="toggle-btn"
              onClick={() => changeLanguage(language === 'ar' ? 'en' : 'ar')}
            >
              {language === 'ar' ? '🇺🇸 EN' : '🇸🇦 AR'}
            </button>
            <button 
              className="toggle-btn"
              onClick={toggleTheme}
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
          </div>
          <div className="notification-wrapper">
            <button 
              className="notification-btn"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              🔔
              {notifications.filter(n => !n.read).length > 0 && (
                <span className="notification-dot">
                  {notifications.filter(n => !n.read).length}
                </span>
              )}
            </button>
            {showNotifications && (
              <div className="notification-dropdown">
                <div className="notification-header">
                  <h3>{language === 'ar' ? 'الإشعارات' : 'Notifications'}</h3>
                  <button 
                    onClick={() => {
                      setNotifications(notifications.map(n => ({ ...n, read: true })));
                    }}
                  >
                    {language === 'ar' ? 'تحديد الكل كمقروء' : 'Mark all as read'}
                  </button>
                </div>
                <div className="notification-list">
                  {notifications.length === 0 ? (
                    <div className="no-notifications">
                      <p>{language === 'ar' ? 'لا توجد إشعارات' : 'No notifications'}</p>
                    </div>
                  ) : (
                    notifications.map(notification => (
                      <div key={notification.id} className={`notification-item ${notification.read ? 'read' : 'unread'}`}>
                        <div className="notification-content">
                          <h4>{notification.title}</h4>
                          <p>{notification.message}</p>
                          <span className="notification-time">
                            {new Date(notification.timestamp).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                {notifications.length > 0 && (
                  <div className="notification-footer">
                    <button 
                      onClick={() => setNotifications([])}
                      className="clear-all-btn"
                    >
                      {language === 'ar' ? 'مسح الكل' : 'Clear All'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
          {isLoggedIn ? (
            <div className="user-profile">
              <span>👤</span>
              <span>{currentUser?.name || currentUser?.email?.split('@')[0] || 'أحمد'}</span>
              <button 
                className="logout-btn"
                onClick={handleLogout}
              >
                {t('logout')}
              </button>
            </div>
          ) : (
            <button 
              className="login-btn"
              onClick={() => setShowGoogleAuth(true)}
            >
              {t('login')}
            </button>
          )}
        </div>
      </nav>

      {/* المحتوى الرئيسي */}
      <div className="main-content">
        {/* قسم التبرعات */}
        <div className="banner-section">
          <LocationDetector 
            onLocationDetected={handleLocationDetected}
            onLocationUpdate={handleLocationDetected}
          />

          {/* قسم الثقة والمميزات */}
          <TrustFeatures />

          {/* قسم الإحصائيات */}
          <div className="stats-cards">
            <div className="stat-card">
              <div className="stat-number">{donations.length}</div>
              <div className="stat-label">{t('availableDonations')}</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                {donations.filter(d => d.status === 'محجوز').length}
              </div>
              <div className="stat-label">{t('reservedDonations')}</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                {donations.length > 0 ? Math.round((donations.filter(d => d.status === 'مكتمل').length / donations.length) * 100) : 0}%
              </div>
              <div className="stat-label">{t('utilizationRate')}</div>
            </div>
          </div>

          {/* رسالة ترحيب إذا لا توجد تبرعات */}
          {donations.length === 0 && (
            <div className="welcome-message">
              <div className="welcome-icon">🍽️</div>
              <h2>{language === 'ar' ? 'مرحباً بك في Meals of Mercy: Charity Donate!' : 'Welcome to Meals of Mercy: Charity Donate!'}</h2>
              <p>{language === 'ar' ? 'لا توجد تبرعات حالياً. كن أول من يضيف تبرعاً!' : 'No donations available yet. Be the first to add a donation!'}</p>
              {isLoggedIn && (
                <button 
                  className="add-first-donation-btn"
                  onClick={() => setShowAddDonation(true)}
                >
                  {language === 'ar' ? '🎁 أضف أول تبرع' : '🎁 Add First Donation'}
                </button>
              )}
            </div>
          )}

          {/* الأقسام الإضافية */}
          <div className="feature-section">
            <div className="feature-card">
              <div className="feature-icon">➕</div>
              <div className="feature-title">{t('extraContribution')}</div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📦</div>
              <div className="feature-title">{t('requestReceipt')}</div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">❤️</div>
              <div className="feature-title">{t('helpNeedy')}</div>
            </div>
          </div>
        </div>

        {/* قسم التبرعات */}
        <div className="donations-section">
          <div className="donations-header">
            <h2 className="donations-title">{t('availableDonationsTitle')}</h2>
          </div>

          {/* الفلاتر */}
          <div className="filters">
            {filters.map(filter => (
              <button
                key={filter}
                className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* قائمة التبرعات */}
          <div className="donation-list">
            {sortedDonations.map(donation => (
              <div key={donation.id} className="donation-card">
                <div className="donation-image">
                  <FoodImage 
                    category={donation.category} 
                    type={donation.type} 
                    className="donation-food-image"
                  />
                </div>
                <div className="donation-info">
                  <div className="donation-header">
                    <div className="donation-type">{donation.type}</div>
                    <div className="donation-meta">
                      {getStatusBadge(donation.status)}
                      {userLocation && (
                        <div className="distance-badge">
                          📍 {calculateDistance(donation.location, userLocation).toFixed(1)} كم
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="donation-details">
                    <div className="donation-location">
                      <span className="detail-icon">📍</span>
                      <span className="detail-text">{t('location')}: {donation.location}</span>
                    </div>
                    <div className="donor-info">
                      <span className="detail-icon">👤</span>
                      <span className="detail-text">{t('donor')}: {donation.donor}</span>
                    </div>
                    <div className="quantity-info">
                      <span className="detail-icon">📦</span>
                      <span className="detail-text">{t('quantity')}: {donation.quantity}</span>
                    </div>
                    {donation.description && (
                      <div className="description-info">
                        <span className="detail-icon">📝</span>
                        <span className="detail-text">{donation.description}</span>
                      </div>
                    )}
                  </div>
                  <CountdownTimer 
                    expiryDate={donation.expiryDate} 
                    expiryTime={donation.expiryTime}
                  />
                  {ratings[donation.id] && (
                    <RatingDisplay ratings={ratings[donation.id]} />
                  )}
                </div>
                <div className="donation-actions">
                  <button 
                    className="request-btn"
                    onClick={() => handleRequestDonation(donation.id)}
                    disabled={donation.status !== 'available'}
                  >
                    {donation.status === 'available' ? t('requestReceiptBtn') : 
                     donation.status === 'reserved' ? t('reserved') : t('completed')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* نماذج منبثقة */}
      {showAddDonation && (
        <AddDonationForm
          onClose={() => setShowAddDonation(false)}
          onAddDonation={handleAddDonation}
        />
      )}

      {showClothingDonation && (
        <ClothingDonationForm
          onClose={() => setShowClothingDonation(false)}
          onAddDonation={handleAddClothingDonation}
        />
      )}

      {/* نافذة الخريطة */}
      {showMap && (
        <div className="modal">
          <div className="modal-overlay" onClick={() => setShowMap(false)}></div>
          <div className="modal-content map-modal">
            <div className="modal-header">
              <h2>{language === 'ar' ? '🗺️ خريطة التبرعات' : '🗺️ Donation Map'}</h2>
              <button 
                className="close-modal"
                onClick={() => setShowMap(false)}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <DonationMap 
                donations={donations}
                userLocation={userLocation}
                currentUser={currentUser}
                onRequestDonation={handleRequestDonation}
              />
            </div>
          </div>
        </div>
      )}

      {/* نافذة التقييمات */}
      {showRatings && (
        <div className="modal">
          <div className="modal-overlay" onClick={() => setShowRatings(false)}></div>
          <div className="modal-content rating-modal">
            <div className="modal-header">
              <h2>{language === 'ar' ? '⭐ نظام التقييم' : '⭐ Rating System'}</h2>
              <button 
                className="close-modal"
                onClick={() => setShowRatings(false)}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <RatingSystem 
                currentUser={currentUser}
                donations={donations}
                onRateDonation={onRateDonation}
              />
            </div>
          </div>
        </div>
      )}

      {/* نافذة تسجيل الدخول */}
      {showLogin && (
        <LoginForm
          onClose={() => setShowLogin(false)}
          onLogin={handleLogin}
          onSwitchToGoogleAuth={() => {
            setShowLogin(false);
            setShowGoogleAuth(true);
          }}
        />
      )}

      {}
      {showGoogleAuth && !isLoggedIn && (
        <GoogleAuth onLogin={handleLogin} />
      )}

      {}
      {showNotifications && (
        <div className="notification-dropdown">
          <NotificationSystem 
            notifications={notifications}
            onClearAll={() => setNotifications([])}
          />
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </LanguageProvider>
  );
}
