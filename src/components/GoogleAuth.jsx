import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './GoogleAuth.css';

export default function GoogleAuth({ onLogin }) {
  const { t, language } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGoogleLogin = () => {
    setIsLoading(true);
    setError('');
    
    // محاكاة تسجيل الدخول بـ Google
    // في التطبيق الحقيقي، ستحتاج إلى إعداد Google OAuth
    setTimeout(() => {
      // بيانات وهمية للمستخدم
      const mockUser = {
        email: 'user@gmail.com',
        name: 'أحمد محمد',
        picture: 'https://lh3.googleusercontent.com/a/default-user',
        userType: 'donor'
      };
      
      setIsLoading(false);
      onLogin(mockUser);
    }, 2000);
  };

  const handleEmailLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');
    
    // محاكاة تسجيل الدخول بالإيميل والباسورد
    setTimeout(() => {
      if (email && password) {
        const mockUser = {
          email: email,
          name: email.split('@')[0],
          picture: 'https://ui-avatars.com/api/?name=User&background=random',
          userType: 'donor'
        };
        
        setIsLoading(false);
        onLogin(mockUser);
      } else {
        setIsLoading(false);
        setError(language === 'ar' ? 'الرجاء إدخال الإيميل والباسورد' : 'Please enter email and password');
      }
    }, 1500);
  };

  return (
    <div className="google-auth-container">
      <div className="auth-content">
        <div className="auth-header">
          <h2>{language === 'ar' ? 'تسجيل الدخول' : 'Login'}</h2>
          <p>{language === 'ar' ? 'اختر طريقة تسجيل الدخول' : 'Choose login method'}</p>
        </div>

        <div className="auth-methods">
          {/* تسجيل الدخول بـ Google */}
          <div className="auth-method">
            <div className="method-header">
              <span className="google-icon">🔍</span>
              <h3>{language === 'ar' ? 'تسجيل الدخول بحساب Google' : 'Login with Google Account'}</h3>
            </div>
            <button 
              className="google-btn"
              onClick={handleGoogleLogin}
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="loading-spinner"></div>
              ) : (
                <>
                  <span className="btn-icon">🌐</span>
                  <span className="btn-text">
                    {language === 'ar' ? 'تسجيل الدخول بـ Google' : 'Sign in with Google'}
                  </span>
                </>
              )}
            </button>
            <p className="method-description">
              {language === 'ar' 
                ? 'استخدم حساب Google الخاص بك لتسجيل الدخول السريع والآمن' 
                : 'Use your personal Google account for quick and secure login'
              }
            </p>
          </div>

          {/* فاصل */}
          <div className="auth-divider">
            <span>{language === 'ar' ? 'أو' : 'OR'}</span>
          </div>

          {/* تسجيل الدخول بالإيميل والباسورد */}
          <div className="auth-method">
            <div className="method-header">
              <span className="email-icon">📧</span>
              <h3>{language === 'ar' ? 'تسجيل الدخول بالإيميل والباسورد' : 'Login with Email and Password'}</h3>
            </div>
            <form onSubmit={handleEmailLogin} className="email-form">
              <div className="form-group">
                <label>{language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}</label>
                <input 
                  type="email" 
                  name="email" 
                  placeholder={language === 'ar' ? 'example@email.com' : 'Enter your email'}
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="form-group">
                <label>{language === 'ar' ? 'كلمة المرور' : 'Password'}</label>
                <input 
                  type="password" 
                  name="password" 
                  placeholder={language === 'ar' ? '••••••' : 'Enter your password'}
                  required
                  disabled={isLoading}
                />
              </div>
              {error && (
                <div className="error-message">
                  <span>⚠️</span>
                  {error}
                </div>
              )}
              <button 
                type="submit" 
                className="email-submit-btn"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="loading-spinner"></div>
                ) : (
                  <>
                    <span className="btn-icon">🔐</span>
                    <span className="btn-text">
                      {language === 'ar' ? 'تسجيل الدخول' : 'Login'}
                    </span>
                  </>
                )}
              </button>
            </form>
            <p className="method-description">
              {language === 'ar' 
                ? 'استخدم الإيميل والباسورد التقليديين' 
                : 'Use traditional email and password login'
              }
            </p>
          </div>
        </div>

        <div className="auth-footer">
          <div className="security-info">
            <span className="security-icon">🔒</span>
            <p>
              {language === 'ar' 
                ? 'تسجيل الدخول آمن ومشفر. بياناتك محمية.' 
                : 'Secure and encrypted login. Your data is protected.'
              }
            </p>
          </div>
          <div className="signup-info">
            <span className="signup-icon">👤</span>
            <p>
              {language === 'ar' 
                ? 'ليس لديك حساب؟' 
                : 'Don\'t have an account?'
              }{' '}
              <a href="#" className="signup-link">
                {language === 'ar' ? 'إنشاء حساب جديد' : 'Create a new account'}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
