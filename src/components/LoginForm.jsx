import { useState } from 'react';
import './LoginForm.css';

export default function LoginForm({ onLogin, onSwitchToGoogleAuth, onSwitchToRegister }) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    userType: 'donor'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(formData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2 className="form-title">تسجيل الدخول</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">البريد الإلكتروني</label>
            <input
              type="email"
              name="email"
              className="form-input"
              placeholder="أدخل بريدك الإلكتروني"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">كلمة المرور</label>
            <input
              type="password"
              name="password"
              className="form-input"
              placeholder="أدخل كلمة المرور"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">نوع المستخدم</label>
            <select
              name="userType"
              className="form-input"
              value={formData.userType}
              onChange={handleChange}
            >
              <option value="donor">متبرع</option>
              <option value="recipient">مستلم</option>
              <option value="charity">جمعية خيرية</option>
            </select>
          </div>

          <button type="submit" className="submit-button">
            تسجيل الدخول
          </button>
        </form>

        <div className="login-footer">
          <button 
            className="google-auth-btn"
            onClick={onSwitchToGoogleAuth}
          >
            <span className="btn-icon">🔍</span>
            <span className="btn-text">{language === 'ar' ? 'تسجيل الدخول بـ Google' : 'Login with Google'}</span>
          </button>
          <p>{language === 'ar' ? 'أو استخدم الإيميل والباسورد التقليديين' : 'Or use traditional email and password'}</p>
          <p>{language === 'ar' ? 'ليس لديك حساب؟' : 'Don\'t have an account?'}</p>
          <button 
            type="button" 
            className="link" 
            onClick={onSwitchToRegister}
          >
            {language === 'ar' ? 'إنشاء حساب جديد' : 'Create a new account'}
          </button>
        </div>
      </div>
    </div>
  );
}
