import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './RatingSystem.css';

export default function RatingSystem({ currentUser, donations, onRateDonation }) {
  const { t, language } = useLanguage();
  const [userRatings, setUserRatings] = useState({});
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [selectedDonation, setSelectedDonation] = useState(null);
  const [tempRating, setTempRating] = useState(0);
  const [review, setReview] = useState('');

  useEffect(() => {
    // جلب التقييمات السابقة للمستخدم
    const savedRatings = localStorage.getItem('userRatings');
    if (savedRatings) {
      setUserRatings(JSON.parse(savedRatings));
    }
  }, []);

  const handleRateDonation = (donation) => {
    if (!currentUser) {
      alert(language === 'ar' ? 'يجب تسجيل الدخول أولاً' : 'Please login first');
      return;
    }

    // التحقق من أن المستخدم قد استلم التبرع بالفعل
    if (donation.status !== 'completed') {
      alert(language === 'ar' ? 'يمكنك تقييم التبرع فقط بعد استلامه' : 'You can only rate donations after receiving them');
      return;
    }

    // التحقق من أن المستخدم لم يقيم التبرع من قبل
    const existingRating = userRatings[donation.id];
    if (existingRating) {
      alert(language === 'ar' ? 'لقد قمت بتقييم هذا التبرع من قبل' : 'You have already rated this donation');
      return;
    }

    setSelectedDonation(donation);
    setShowRatingModal(true);
    setTempRating(0);
    setReview('');
  };

  const submitRating = () => {
    if (tempRating === 0) {
      alert(language === 'ar' ? 'يرجى اختيار تقييم' : 'Please select a rating');
      return;
    }

    const ratingData = {
      donationId: selectedDonation.id,
      userId: currentUser.id,
      userName: currentUser.name,
      rating: tempRating,
      review: review,
      timestamp: new Date().toISOString()
    };

    // حفظ التقييم
    const updatedRatings = {
      ...userRatings,
      [selectedDonation.id]: ratingData
    };

    setUserRatings(updatedRatings);
    localStorage.setItem('userRatings', JSON.stringify(updatedRatings));

    // تحديث تقييم التبرع
    onRateDonation(selectedDonation.id, tempRating, review);

    // إغلاق النافذة
    setShowRatingModal(false);
    setSelectedDonation(null);
    setTempRating(0);
    setReview('');

    alert(language === 'ar' ? 'شكراً لتقييمك!' : 'Thank you for your rating!');
  };

  const renderStars = (rating, interactive = false, onStarClick = null) => {
    return (
      <div className={`stars ${interactive ? 'interactive' : ''}`}>
        {[1, 2, 3, 4, 5].map(star => (
          <button
            key={star}
            className={`star ${star <= rating ? 'filled' : ''}`}
            onClick={() => interactive && onStarClick && onStarClick(star)}
            disabled={!interactive}
          >
            ⭐
          </button>
        ))}
      </div>
    );
  };

  const getAverageRating = (donation) => {
    // محاكاة تقييمات المستخدمين الآخرين
    const mockRatings = [4, 5, 3, 4, 5, 4, 3, 5, 4, 4];
    const userRating = userRatings[donation.id]?.rating || 0;
    const allRatings = userRating > 0 ? [...mockRatings, userRating] : mockRatings;
    
    const sum = allRatings.reduce((acc, rating) => acc + rating, 0);
    return (sum / allRatings.length).toFixed(1);
  };

  const getRatingCount = (donation) => {
    const userRating = userRatings[donation.id]?.rating || 0;
    return userRating > 0 ? 11 : 10; // 10 تقييمات وهمية + تقييم المستخدم إذا وجد
  };

  return (
    <div className="rating-system">
      {/* قائمة التبرعات المتاحة للتقييم */}
      <div className="rating-list">
        <h3>{language === 'ar' ? '🌟 تقييم التبرعات' : '🌟 Rate Donations'}</h3>
        <p>{language === 'ar' ? 'قيم التبرعات التي استلمتها' : 'Rate donations you received'}</p>
        
        <div className="donations-to-rate">
          {donations
            .filter(donation => 
              donation.status === 'completed' && 
              !userRatings[donation.id] &&
              donation.recipientId === currentUser?.id
            )
            .map(donation => (
              <div key={donation.id} className="donation-to-rate">
                <div className="donation-info">
                  <h4>{donation.type}</h4>
                  <p>{donation.quantity}</p>
                  <p>{donation.location}</p>
                  <div className="average-rating">
                    <span>{language === 'ar' ? 'متوسط التقييم:' : 'Average rating:'}</span>
                    {renderStars(Math.round(getAverageRating(donation)))}
                    <span className="rating-value">{getAverageRating(donation)}</span>
                    <span className="rating-count">({getRatingCount(donation)})</span>
                  </div>
                </div>
                <button
                  className="rate-btn"
                  onClick={() => handleRateDonation(donation)}
                >
                  {language === 'ar' ? 'قيم الآن' : 'Rate Now'}
                </button>
              </div>
            ))}
        </div>

        {donations.filter(d => 
          d.status === 'completed' && 
          !userRatings[d.id] &&
          d.recipientId === currentUser?.id
        ).length === 0 && (
          <div className="no-ratings">
            <span className="no-ratings-icon">🌟</span>
            <h4>{language === 'ar' ? 'لا توجد تبرعات للتقييم' : 'No donations to rate'}</h4>
            <p>{language === 'ar' ? 'ستظهر التبرعات التي استلمتها هنا' : 'Donations you received will appear here'}</p>
          </div>
        )}

        {/* تقييماتي السابقة */}
        <div className="my-ratings">
          <h4>{language === 'ar' ? '📝 تقييماتي السابقة' : '📝 My Previous Ratings'}</h4>
          <div className="ratings-history">
            {Object.values(userRatings).map(rating => {
              const donation = donations.find(d => d.id === rating.donationId);
              if (!donation) return null;
              
              return (
                <div key={rating.donationId} className="rating-history-item">
                  <div className="rating-info">
                    <h5>{donation.type}</h5>
                    <p>{donation.quantity} - {donation.location}</p>
                    {renderStars(rating.rating)}
                    <span className="rating-date">
                      {new Date(rating.timestamp).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US')}
                    </span>
                  </div>
                  {rating.review && (
                    <div className="rating-review">
                      <p>"{rating.review}"</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {Object.keys(userRatings).length === 0 && (
            <div className="no-history">
              <p>{language === 'ar' ? 'لم تقم بتقييم أي تبرع بعد' : 'You haven\'t rated any donations yet'}</p>
            </div>
          )}
        </div>
      </div>

      {/* نافذة التقييم */}
      {showRatingModal && selectedDonation && (
        <div className="rating-modal">
          <div className="modal-overlay" onClick={() => setShowRatingModal(false)}></div>
          <div className="modal-content">
            <div className="modal-header">
              <h3>{language === 'ar' ? '🌟 قيم التبرع' : '🌟 Rate Donation'}</h3>
              <button 
                className="close-modal"
                onClick={() => setShowRatingModal(false)}
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              <div className="donation-summary">
                <h4>{selectedDonation.type}</h4>
                <p>{selectedDonation.quantity}</p>
                <p>{selectedDonation.location}</p>
                <p>{selectedDonation.donor}</p>
              </div>

              <div className="rating-section">
                <label>{language === 'ar' ? 'كم كانت جودة التبرع؟' : 'How was the donation quality?'}</label>
                {renderStars(tempRating, true, setTempRating)}
                <div className="rating-labels">
                  <span>{language === 'ar' ? 'سيء' : 'Poor'}</span>
                  <span>{language === 'ar' ? 'ممتاز' : 'Excellent'}</span>
                </div>
              </div>

              <div className="review-section">
                <label>{language === 'ar' ? 'اكتب مراجعة (اختياري)' : 'Write a review (optional)'}</label>
                <textarea
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  placeholder={language === 'ar' 
                    ? 'شارك تجربتك مع هذا التبرع...' 
                    : 'Share your experience with this donation...'
                  }
                  rows="4"
                  maxLength="500"
                />
                <div className="char-count">
                  {review.length}/500
                </div>
              </div>

              <div className="rating-categories">
                <h4>{language === 'ar' ? 'قيم الجوانب التالية:' : 'Rate the following aspects:'}</h4>
                <div className="categories-grid">
                  <div className="category">
                    <span>{language === 'ar' ? 'جودة الطعام' : 'Food Quality'}</span>
                    {renderStars(tempRating, true, setTempRating)}
                  </div>
                  <div className="category">
                    <span>{language === 'ar' ? 'التغليف' : 'Packaging'}</span>
                    {renderStars(tempRating, true, setTempRating)}
                  </div>
                  <div className="category">
                    <span>{language === 'ar' ? 'التوصيل' : 'Delivery'}</span>
                    {renderStars(tempRating, true, setTempRating)}
                  </div>
                  <div className="category">
                    <span>{language === 'ar' ? 'التواصل' : 'Communication'}</span>
                    {renderStars(tempRating, true, setTempRating)}
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button 
                className="cancel-btn"
                onClick={() => setShowRatingModal(false)}
              >
                {language === 'ar' ? 'إلغاء' : 'Cancel'}
              </button>
              <button 
                className="submit-btn"
                onClick={submitRating}
                disabled={tempRating === 0}
              >
                {language === 'ar' ? 'إرسال التقييم' : 'Submit Rating'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
