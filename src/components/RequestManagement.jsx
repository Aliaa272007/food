import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './RequestManagement.css';

export default function RequestManagement({ currentUser, donations, onUpdateDonation }) {
  const { t, language } = useLanguage();
  const [userRequests, setUserRequests] = useState([]);
  const [ratings, setRatings] = useState({});

  useEffect(() => {
    // جلب طلبات المستخدم الحالية
    const requests = donations.filter(donation => 
      donation.requests && 
      donation.requests.some(req => req.userId === currentUser?.id)
    );
    setUserRequests(requests);
  }, [donations, currentUser]);

  const handleRequestDonation = (donation) => {
    if (!currentUser) {
      alert(language === 'ar' ? 'يجب تسجيل الدخول أولاً' : 'Please login first');
      return;
    }

    const request = {
      id: Date.now(),
      userId: currentUser.id,
      userName: currentUser.name,
      userEmail: currentUser.email,
      userPhone: currentUser.phone,
      status: 'pending',
      createdAt: new Date().toISOString(),
      message: language === 'ar' 
        ? `طلب من ${currentUser.name} لاستلام ${donation.type}`
        : `Request from ${currentUser.name} to pickup ${donation.type}`
    };

    // تحديث التبرع بإضافة الطلب
    const updatedDonation = {
      ...donation,
      requests: [...(donation.requests || []), request],
      status: 'reserved'
    };

    onUpdateDonation(updatedDonation.id, updatedDonation);
    
    // إضافة الطلب لقائمة طلبات المستخدم
    setUserRequests(prev => [...prev, { ...updatedDonation, userRequest: request }]);
    
    alert(language === 'ar' ? 'تم إرسال الطلب بنجاح!' : 'Request sent successfully!');
  };

  const handleCancelRequest = (donationId, requestId) => {
    const donation = donations.find(d => d.id === donationId);
    if (!donation) return;

    // إلغاء الطلب
    const updatedRequests = donation.requests.filter(req => req.id !== requestId);
    const updatedDonation = {
      ...donation,
      requests: updatedRequests,
      status: updatedRequests.length === 0 ? 'available' : 'reserved'
    };

    onUpdateDonation(donationId, updatedDonation);
    setUserRequests(prev => prev.filter(req => req.id !== donationId));
    
    alert(language === 'ar' ? 'تم إلغاء الطلب' : 'Request cancelled');
  };

  const handleRateDonation = (donationId, rating) => {
    setRatings(prev => ({
      ...prev,
      [donationId]: rating
    }));
    
    alert(language === 'ar' ? 'شكراً لتقييمك!' : 'Thank you for your rating!');
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending':
        return <span className="status-badge pending">{language === 'ar' ? 'قيد الانتظار' : 'Pending'}</span>;
      case 'approved':
        return <span className="status-badge approved">{language === 'ar' ? 'موافق' : 'Approved'}</span>;
      case 'rejected':
        return <span className="status-badge rejected">{language === 'ar' ? 'مرفوض' : 'Rejected'}</span>;
      case 'completed':
        return <span className="status-badge completed">{language === 'ar' ? 'مكتمل' : 'Completed'}</span>;
      default:
        return null;
    }
  };

  const renderStars = (rating, donationId) => {
    return (
      <div className="rating-stars">
        {[1, 2, 3, 4, 5].map(star => (
          <button
            key={star}
            className={`star ${star <= rating ? 'active' : ''}`}
            onClick={() => handleRateDonation(donationId, star)}
          >
            ⭐
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="request-management">
      <div className="management-header">
        <h2>{language === 'ar' ? '📋 إدارة الطلبات' : '📋 Request Management'}</h2>
        <p>{language === 'ar' ? 'تتبع طلباتك وتقييم التبرعات' : 'Track your requests and rate donations'}</p>
      </div>

      <div className="requests-container">
        {userRequests.length === 0 ? (
          <div className="no-requests">
            <span className="no-requests-icon">📋</span>
            <h3>{language === 'ar' ? 'لا توجد طلبات' : 'No requests yet'}</h3>
            <p>{language === 'ar' ? 'ابدأ بطلب تبرع الآن' : 'Start by requesting a donation'}</p>
          </div>
        ) : (
          <div className="requests-grid">
            {userRequests.map(request => (
              <div key={request.id} className="request-card">
                <div className="request-header">
                  <h3>{request.type}</h3>
                  <div className="request-meta">
                    {getStatusBadge(request.userRequest?.status)}
                    <span className="request-date">
                      {new Date(request.userRequest?.createdAt).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US')}
                    </span>
                  </div>
                </div>

                <div className="request-details">
                  <div className="detail-item">
                    <span className="detail-icon">🍽️</span>
                    <span className="detail-text">{request.type}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">📦</span>
                    <span className="detail-text">{request.quantity}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">📍</span>
                    <span className="detail-text">{request.location}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">⏰</span>
                    <span className="detail-text">
                      {language === 'ar' ? 'ينتهي:' : 'Expires:'} {request.expiryDate} {request.expiryTime}
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">👤</span>
                    <span className="detail-text">{request.donor}</span>
                  </div>
                </div>

                <div className="request-message">
                  <strong>{language === 'ar' ? 'رسالة الطلب:' : 'Request Message:'}</strong>
                  <p>{request.userRequest?.message}</p>
                </div>

                <div className="request-timer">
                  <CountdownTimer 
                    expiryDate={request.expiryDate} 
                    expiryTime={request.expiryTime}
                  />
                </div>

                <div className="request-actions">
                  {request.userRequest?.status === 'pending' && (
                    <button
                      className="cancel-btn"
                      onClick={() => handleCancelRequest(request.id, request.userRequest.id)}
                    >
                      {language === 'ar' ? 'إلغاء الطلب' : 'Cancel Request'}
                    </button>
                  )}
                  
                  {request.userRequest?.status === 'completed' && !ratings[request.id] && (
                    <div className="rating-section">
                      <h4>{language === 'ar' ? 'قيم التبرع:' : 'Rate this donation:'}</h4>
                      {renderStars(0, request.id)}
                    </div>
                  )}
                  
                  {ratings[request.id] && (
                    <div className="rating-display">
                      <span className="rating-label">{language === 'ar' ? 'تقييمك:' : 'Your rating:'}</span>
                      <div className="rating-stars">
                        {[1, 2, 3, 4, 5].map(star => (
                          <span key={star} className={`star ${star <= ratings[request.id] ? 'active' : ''}`}>
                            ⭐
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
