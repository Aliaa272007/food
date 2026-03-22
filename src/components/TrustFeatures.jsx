import { useLanguage } from '../contexts/LanguageContext';
import './TrustFeatures.css';

export default function TrustFeatures() {
  const { t, language } = useLanguage();
  
  const features = [
    {
      icon: '🚀',
      title: language === 'ar' ? 'سريع وسهل' : 'Fast & Easy',
      description: language === 'ar' ? 'تبرع بدقائق' : 'Donate in minutes',
      color: '#667eea'
    },
    {
      icon: '🔒',
      title: language === 'ar' ? 'آمن وموثوق' : 'Safe & Trusted',
      description: language === 'ar' ? 'مجتمع موثوق' : 'Verified community',
      color: '#4caf50'
    },
    {
      icon: '❤️',
      title: language === 'ar' ? 'تأثير حقيقي' : 'Real Impact',
      description: language === 'ar' ? 'ساعد المحتاجين' : 'Help those in need',
      color: '#ff6b35'
    }
  ];

  return (
    <div className="trust-features-container">
      <div className="trust-features">
        {features.map((feature, index) => (
          <div key={index} className="trust-feature-item">
            <div 
              className="trust-feature-icon"
              style={{ '--feature-color': feature.color }}
            >
              {feature.icon}
            </div>
            <div className="trust-feature-content">
              <h3 className="trust-feature-title">{feature.title}</h3>
              <p className="trust-feature-description">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// نسخة مصغرة للإضافة في أماكن أخرى
export function MiniTrustFeatures({ className = '' }) {
  const { language } = useLanguage();
  
  const features = [
    { icon: '🚀', title: language === 'ar' ? 'سريع' : 'Fast' },
    { icon: '🔒', title: language === 'ar' ? 'آمن' : 'Safe' },
    { icon: '❤️', title: language === 'ar' ? 'مؤثر' : 'Impact' }
  ];

  return (
    <div className={`mini-trust-features ${className}`}>
      {features.map((feature, index) => (
        <div key={index} className="mini-trust-item">
          <span className="mini-trust-icon">{feature.icon}</span>
          <span className="mini-trust-title">{feature.title}</span>
        </div>
      ))}
    </div>
  );
}
