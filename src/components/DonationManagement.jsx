import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import LocationDetector from './LocationDetector';
import './DonationManagement.css';

export default function DonationManagement({ currentUser, onAddDonation }) {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    foodType: '',
    quantity: '',
    expiryDate: '',
    expiryTime: '',
    address: '',
    image: null,
    description: '',
    location: ''
  });
  const [userLocation, setUserLocation] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);

  const foodTypes = [
    { value: 'rice_meat', label: language === 'ar' ? 'أرز ودجاج' : 'Rice and Chicken' },
    { value: 'pasta', label: language === 'ar' ? 'باستا' : 'Pasta' },
    { value: 'vegetables', label: language === 'ar' ? 'خضروات' : 'Vegetables' },
    { value: 'fruits', label: language === 'ar' ? 'فواكه' : 'Fruits' },
    { value: 'bread', label: language === 'ar' ? 'خبز' : 'Bread' },
    { value: 'meals', label: language === 'ar' ? 'وجبات جاهزة' : 'Ready Meals' },
    { value: 'sweets', label: language === 'ar' ? 'حلويات' : 'Sweets' },
    { value: 'dairy', label: language === 'ar' ? 'منتجات ألبان' : 'Dairy Products' },
    { value: 'other', label: language === 'ar' ? 'أخرى' : 'Other' }
  ];

  const handleLocationDetected = (location) => {
    setUserLocation(location);
    setFormData(prev => ({
      ...prev,
      location: location.name || location
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
        setFormData(prev => ({
          ...prev,
          image: file
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const donation = {
      id: Date.now(),
      ...formData,
      donor: currentUser.name,
      donorEmail: currentUser.email,
      donorPhone: currentUser.phone,
      createdAt: new Date().toISOString(),
      status: 'available',
      type: formData.foodType,
      location: formData.location || userLocation?.name || 'القاهرة'
    };

    setTimeout(() => {
      onAddDonation(donation);
      setIsLoading(false);
      
      // إعادة تعبئة النموذج
      setFormData({
        foodType: '',
        quantity: '',
        expiryDate: '',
        expiryTime: '',
        address: '',
        image: null,
        description: '',
        location: ''
      });
      setPreviewImage(null);
      
      alert(language === 'ar' ? 'تم إضافة التبرع بنجاح!' : 'Donation added successfully!');
    }, 2000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="donation-management">
      <div className="donation-form-container">
        <div className="form-header">
          <h2>{language === 'ar' ? 'إضافة تبرع جديد' : 'Add New Donation'}</h2>
          <p>{language === 'ar' ? 'ساعد في تقليل هدر الطعام ومساعدة المحتاجين' : 'Help reduce food waste and assist those in need'}</p>
        </div>

        <form onSubmit={handleSubmit} className="donation-form">
          {/* قسم تحديد الموقع */}
          <div className="location-section">
            <h3>{language === 'ar' ? '📍 تحديد الموقع' : '📍 Location Detection'}</h3>
            <LocationDetector 
              onLocationDetected={handleLocationDetected}
              onLocationUpdate={handleLocationDetected}
            />
          </div>

          {/* معلومات الطعام */}
          <div className="food-info-section">
            <h3>{language === 'ar' ? '🍽️ معلومات الطعام' : '🍽️ Food Information'}</h3>
            
            <div className="form-row">
              <div className="form-group">
                <label>{language === 'ar' ? 'نوع الطعام' : 'Food Type'}</label>
                <select
                  name="foodType"
                  value={formData.foodType}
                  onChange={handleChange}
                  required
                >
                  <option value="">{language === 'ar' ? 'اختر نوع الطعام' : 'Select food type'}</option>
                  {foodTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>{language === 'ar' ? 'الكمية' : 'Quantity'}</label>
                <input
                  type="text"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                  placeholder={language === 'ar' ? 'مثال: 5 وجبات' : 'Example: 5 meals'}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>{language === 'ar' ? 'تاريخ انتهاء الصلاحية' : 'Expiry Date'}</label>
                <input
                  type="date"
                  name="expiryDate"
                  value={formData.expiryDate}
                  onChange={handleChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div className="form-group">
                <label>{language === 'ar' ? 'وقت انتهاء الصلاحية' : 'Expiry Time'}</label>
                <input
                  type="time"
                  name="expiryTime"
                  value={formData.expiryTime}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>{language === 'ar' ? 'العنوان التفصيلي' : 'Detailed Address'}</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                placeholder={language === 'ar' ? 'أدخل العنوان الكامل' : 'Enter full address'}
              />
            </div>

            <div className="form-group">
              <label>{language === 'ar' ? 'وصف الطعام' : 'Food Description'}</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
                placeholder={language === 'ar' ? 'صف الطعام بالتفصيل...' : 'Describe the food in detail...'}
              />
            </div>
          </div>

          {/* قسم الصورة */}
          <div className="image-section">
            <h3>{language === 'ar' ? '📷 صورة الطعام' : '📷 Food Image'}</h3>
            <div className="image-upload">
              <div className="upload-area">
                {previewImage ? (
                  <div className="preview-container">
                    <img src={previewImage} alt="Food preview" className="preview-image" />
                    <button
                      type="button"
                      className="remove-image-btn"
                      onClick={() => {
                        setPreviewImage(null);
                        setFormData(prev => ({ ...prev, image: null }));
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <label className="upload-label">
                    <span className="upload-icon">📷</span>
                    <span className="upload-text">
                      {language === 'ar' ? 'اضغط لإضافة صورة' : 'Click to add image'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="file-input"
                    />
                  </label>
                )}
              </div>
            </div>
          </div>

          {/* معلومات المتبرع */}
          <div className="donor-info-section">
            <h3>{language === 'ar' ? '👤 معلومات المتبرع' : '👤 Donor Information'}</h3>
            <div className="info-display">
              <div className="info-item">
                <span className="info-label">{language === 'ar' ? 'الاسم' : 'Name'}:</span>
                <span className="info-value">{currentUser?.name}</span>
              </div>
              <div className="info-item">
                <span className="info-label">{language === 'ar' ? 'البريد الإلكتروني' : 'Email'}:</span>
                <span className="info-value">{currentUser?.email}</span>
              </div>
              <div className="info-item">
                <span className="info-label">{language === 'ar' ? 'الهاتف' : 'Phone'}:</span>
                <span className="info-value">{currentUser?.phone}</span>
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="submit-btn"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="loading-spinner"></div>
              ) : (
                <>
                  <span className="btn-icon">🎁</span>
                  <span className="btn-text">
                    {language === 'ar' ? 'إضافة التبرع' : 'Add Donation'}
                  </span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
