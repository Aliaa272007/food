import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import LocationDetails from './LocationDetails';
import './LocationDetailsModal.css';

export default function LocationDetailsModal({ location, isOpen, onClose }) {
  const { t, language } = useLanguage();
  const [showFullDetails, setShowFullDetails] = useState(false);

  return (
    <div className={`location-details-modal ${isOpen ? 'open' : ''}`}>
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2>{location?.name}</h2>
            <button className="close-btn" onClick={onClose}>✕</button>
          </div>

          <div className="modal-body">
            {/* معاينة صغيرة للموقع */}
            <div className="location-preview">
              <div className="preview-icon">
                <span style={{ fontSize: '3rem' }}>
                  {location?.icon || '📍'}
                </span>
              </div>
              <div className="preview-info">
                <h3>{location?.name}</h3>
                <p>{location?.description}</p>
                <div className="preview-stats">
                  <div className="stat">
                    <span className="stat-label">{language === 'ar' ? 'السكان' : 'Population'}</span>
                    <span className="stat-value">{location?.population}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">{language === 'ar' ? 'المساحة' : 'Area'}</span>
                    <span className="stat-value">{location?.area}</span>
                  </div>
                </div>
              </div>
              <div className="preview-actions">
                <button 
                  className="view-details-btn"
                  onClick={() => setShowFullDetails(true)}
                >
                  {language === 'ar' ? 'عرض التفاصيل الكاملة' : 'View Full Details'}
                </button>
              </div>
            </div>

            {/* التفاصيل الكاملة */}
            {showFullDetails && (
              <LocationDetails 
                location={location}
                onClose={() => setShowFullDetails(false)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
