import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './UserRegistration.css';

export default function UserRegistration({ onRegister, onSwitchToLogin }) {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    userType: 'donor', // donor, recipient, charity, supermarket
    organizationName: '',
    address: '',
    location: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // محاكاة تسجيل المستخدم
    setTimeout(() => {
      const userData = {
        ...formData,
        id: Date.now(),
        createdAt: new Date().toISOString()
      };
      
      onRegister(userData);
      setIsLoading(false);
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
    <div className="registration-container">
      <div className="registration-card">
        <div className="registration-header">
          <h2>{language === 'ar' ? 'إنشاء حساب جديد' : 'Create New Account'}</h2>
          <p>{language === 'ar' ? 'انضم إلى مجتمعنا لمساعدة المحتاجين' : 'Join our community to help those in need'}</p>
        </div>

        <form onSubmit={handleSubmit} className="registration-form">
          {/* معلومات أساسية */}
          <div className="form-section">
            <h3>{language === 'ar' ? 'المعلومات الأساسية' : 'Basic Information'}</h3>
            
            <div className="form-group">
              <label>{language === 'ar' ? 'الاسم الكامل' : 'Full Name'}</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder={language === 'ar' ? 'أدخل اسمك الكامل' : 'Enter your full name'}
              />
            </div>

            <div className="form-group">
              <label>{language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder={language === 'ar' ? 'example@email.com' : 'Enter your email'}
              />
            </div>

            <div className="form-group">
              <label>{language === 'ar' ? 'كلمة المرور' : 'Password'}</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder={language === 'ar' ? '•••••••' : 'Enter your password'}
              />
            </div>

            <div className="form-group">
              <label>{language === 'ar' ? 'رقم الهاتف' : 'Phone Number'}</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder={language === 'ar' ? '01xxxxxxxxx' : 'Enter your phone number'}
              />
            </div>
          </div>

          {/* نوع المستخدم */}
          <div className="form-section">
            <h3>{language === 'ar' ? 'نوع المستخدم' : 'User Type'}</h3>
            <div className="user-types-grid">
              <label className="user-type-card">
                <input
                  type="radio"
                  name="userType"
                  value="donor"
                  checked={formData.userType === 'donor'}
                  onChange={handleChange}
                />
                <div className="card-content">
                  <span className="type-icon">🎁</span>
                  <span className="type-name">{language === 'ar' ? 'متبرع' : 'Donor'}</span>
                  <span className="type-desc">{language === 'ar' ? 'شخص يريد التبرع بالطعام' : 'Person who wants to donate food'}</span>
                </div>
              </label>

              <label className="user-type-card">
                <input
                  type="radio"
                  name="userType"
                  value="recipient"
                  checked={formData.userType === 'recipient'}
                  onChange={handleChange}
                />
                <div className="card-content">
                  <span className="type-icon">🙏</span>
                  <span className="type-name">{language === 'ar' ? 'شخص محتاج' : 'Needy Person'}</span>
                  <span className="type-desc">{language === 'ar' ? 'شخص يحتاج للطعام' : 'Person who needs food'}</span>
                </div>
              </label>

              <label className="user-type-card">
                <input
                  type="radio"
                  name="userType"
                  value="charity"
                  checked={formData.userType === 'charity'}
                  onChange={handleChange}
                />
                <div className="card-content">
                  <span className="type-icon">🏛️</span>
                  <span className="type-name">{language === 'ar' ? 'جمعية خيرية' : 'Charity'}</span>
                  <span className="type-desc">{language === 'ar' ? 'منظمة خيرية' : 'Charity organization'}</span>
                </div>
              </label>

              <label className="user-type-card">
                <input
                  type="radio"
                  name="userType"
                  value="supermarket"
                  checked={formData.userType === 'supermarket'}
                  onChange={handleChange}
                />
                <div className="card-content">
                  <span className="type-icon">🏪</span>
                  <span className="type-name">{language === 'ar' ? 'سوبر ماركت' : 'Supermarket'}</span>
                  <span className="type-desc">{language === 'ar' ? 'متجر طعام' : 'Food store'}</span>
                </div>
              </label>
            </div>
          </div>

          {/* معلومات إضافية */}
          {(formData.userType === 'charity' || formData.userType === 'supermarket') && (
            <div className="form-section">
              <h3>{language === 'ar' ? 'معلومات المنظمة' : 'Organization Info'}</h3>
              <div className="form-group">
                <label>{language === 'ar' ? 'اسم المنظمة' : 'Organization Name'}</label>
                <input
                  type="text"
                  name="organizationName"
                  value={formData.organizationName}
                  onChange={handleChange}
                  required
                  placeholder={language === 'ar' ? 'اسم الجمعية أو المتجر' : 'Organization or store name'}
                />
              </div>
            </div>
          )}

          <div className="form-section">
            <h3>{language === 'ar' ? 'الموقع' : 'Location'}</h3>
            <div className="form-group">
              <label>{language === 'ar' ? 'العنوان' : 'Address'}</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                placeholder={language === 'ar' ? 'أدخل عنوانك الكامل' : 'Enter your full address'}
              />
            </div>
            <div className="form-group">
              <label>{language === 'ar' ? 'المدينة' : 'City'}</label>
              <select
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
              >
                <option value="">{language === 'ar' ? 'اختر المدينة' : 'Select City'}</option>
                <option value="القاهرة">القاهرة</option>
                <option value="الإسكندرية">الإسكندرية</option>
                <option value="الجيزة">الجيزة</option>
                <option value="الدقهلية">الدقهلية</option>
                <option value="الغربية">الغربية</option>
                <option value="الشرقية">الشرقية</option>
                <option value="المنوفية">المنوفية</option>
                <option value="القليوبية">القليوبية</option>
                <option value="البحيرة">البحيرة</option>
                <option value="كفر الشيخ">كفر الشيخ</option>
                <option value="الأقصر">الأقصر</option>
                <option value="أسوان">أسوان</option>
                <option value="أسيوط">أسيوط</option>
                <option value="سوهاج">سوهاج</option>
                <option value="المنيا">المنيا</option>
                <option value="بني سويف">بني سويف</option>
                <option value="الفيوم">الفيوم</option>
                <option value="السويس">السويس</option>
                <option value="الإسماعيلية">الإسماعيلية</option>
                <option value="بورسعيد">بورسعيد</option>
                <option value="دمياط">دمياط</option>
                <option value="الشرقية">الشرقية</option>
                <option value="شمال سيناء">شمال سيناء</option>
                <option value="جنوب سيناء">جنوب سيناء</option>
                <option value="البحر الأحمر">البحر الأحمر</option>
                <option value="الوادي الجديد">الوادي الجديد</option>
                <option value="مطروح">مطروح</option>
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="register-btn"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="loading-spinner"></div>
              ) : (
                language === 'ar' ? 'إنشاء حساب' : 'Create Account'
              )}
            </button>
            
            <div className="login-link">
              <span>{language === 'ar' ? 'لديك حساب بالفعل؟' : 'Already have an account?'}</span>
              <button
                type="button"
                className="link-btn"
                onClick={onSwitchToLogin}
              >
                {language === 'ar' ? 'تسجيل الدخول' : 'Login'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
