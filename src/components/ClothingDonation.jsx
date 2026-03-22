import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './ClothingDonation.css';

export default function ClothingDonation({ onClose, onAddDonation }) {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    type: '',
    category: 'men',
    condition: 'good',
    quantity: '',
    size: '',
    description: '',
    location: '',
    donorName: '',
    donorPhone: '',
    availableUntil: '',
    images: []
  });

  const clothingTypes = [
    { id: 'shirts', icon: '👔', name: language === 'ar' ? 'قمصان' : 'Shirts' },
    { id: 'pants', icon: '👖', name: language === 'ar' ? 'بنطلون' : 'Pants' },
    { id: 'dresses', icon: '👗', name: language === 'ar' ? 'فساتين' : 'Dresses' },
    { id: 'jackets', icon: '🧥', name: language === 'ar' ? 'جاكيتات' : 'Jackets' },
    { id: 'shoes', icon: '👟', name: language === 'ar' ? 'أحذية' : 'Shoes' },
    { id: 'accessories', icon: '👜', name: language === 'ar' ? 'إكسسوارات' : 'Accessories' },
    { id: 'children', icon: '👶', name: language === 'ar' ? 'ملابس أطفال' : 'Children Clothes' },
    { id: 'winter', icon: '🧣', name: language === 'ar' ? 'ملابس شتوية' : 'Winter Clothes' }
  ];

  const conditions = [
    { id: 'new', name: language === 'ar' ? 'جديد' : 'New', color: '#4caf50' },
    { id: 'like-new', name: language === 'ar' ? 'مثل الجديد' : 'Like New', color: '#8bc34a' },
    { id: 'good', name: language === 'ar' ? 'جيد' : 'Good', color: '#ff9800' },
    { id: 'fair', name: language === 'ar' ? 'مقبول' : 'Fair', color: '#ff5722' }
  ];

  const categories = [
    { id: 'men', name: language === 'ar' ? 'رجالي' : 'Men' },
    { id: 'women', name: language === 'ar' ? 'نسائي' : 'Women' },
    { id: 'children', name: language === 'ar' ? 'أطفال' : 'Children' },
    { id: 'unisex', name: language === 'ar' ? 'لكل الجنسين' : 'Unisex' }
  ];

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL'];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const donation = {
      id: Date.now(),
      type: clothingTypes.find(t => t.id === formData.type)?.name || formData.type,
      category: 'clothing',
      condition: formData.condition,
      quantity: formData.quantity,
      size: formData.size,
      description: formData.description,
      location: formData.location,
      donorName: formData.donorName,
      donorPhone: formData.donorPhone,
      availableUntil: formData.availableUntil,
      image: clothingTypes.find(t => t.id === formData.type)?.icon || '👔',
      status: 'available',
      createdAt: new Date().toISOString()
    };

    onAddDonation(donation);
    onClose();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const selectedType = clothingTypes.find(t => t.id === formData.type);

  return (
    <div className="clothing-donation-modal">
      <div className="clothing-donation-content">
        <div className="clothing-donation-header">
          <h2>{language === 'ar' ? 'تبرع بالملابس' : 'Clothing Donation'}</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="clothing-donation-form">
          <div className="clothing-types-grid">
            <h3>{language === 'ar' ? 'نوع الملابس' : 'Clothing Type'}</h3>
            <div className="types-grid">
              {clothingTypes.map(type => (
                <button
                  key={type.id}
                  type="button"
                  className={`type-btn ${formData.type === type.id ? 'active' : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, type: type.id }))}
                >
                  <span className="type-icon">{type.icon}</span>
                  <span className="type-name">{type.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>{language === 'ar' ? 'الفئة' : 'Category'}</label>
              <select name="category" value={formData.category} onChange={handleInputChange}>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>{language === 'ar' ? 'الحالة' : 'Condition'}</label>
              <div className="condition-options">
                {conditions.map(cond => (
                  <button
                    key={cond.id}
                    type="button"
                    className={`condition-btn ${formData.condition === cond.id ? 'active' : ''}`}
                    style={{ '--condition-color': cond.color }}
                    onClick={() => setFormData(prev => ({ ...prev, condition: cond.id }))}
                  >
                    {cond.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>{language === 'ar' ? 'المقاس' : 'Size'}</label>
              <select name="size" value={formData.size} onChange={handleInputChange}>
                <option value="">{language === 'ar' ? 'اختر المقاس' : 'Select Size'}</option>
                {sizes.map(size => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>{language === 'ar' ? 'الكمية' : 'Quantity'}</label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                placeholder={language === 'ar' ? 'عدد القطع' : 'Number of items'}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>{language === 'ar' ? 'الموقع' : 'Location'}</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder={language === 'ar' ? 'المدينة أو الحي' : 'City or Area'}
                required
              />
            </div>

            <div className="form-group">
              <label>{language === 'ar' ? 'متاح حتى' : 'Available Until'}</label>
              <input
                type="date"
                name="availableUntil"
                value={formData.availableUntil}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>{language === 'ar' ? 'اسم المتبرع' : 'Donor Name'}</label>
              <input
                type="text"
                name="donorName"
                value={formData.donorName}
                onChange={handleInputChange}
                placeholder={language === 'ar' ? 'اسمك الكامل' : 'Your full name'}
                required
              />
            </div>

            <div className="form-group">
              <label>{language === 'ar' ? 'رقم الهاتف' : 'Phone Number'}</label>
              <input
                type="tel"
                name="donorPhone"
                value={formData.donorPhone}
                onChange={handleInputChange}
                placeholder={language === 'ar' ? 'رقم للتواصل' : 'Contact number'}
                required
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label>{language === 'ar' ? 'وصف إضافي' : 'Additional Description'}</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder={language === 'ar' ? 'معلومات إضافية عن الملابس...' : 'Additional information about the clothes...'}
              rows="3"
            />
          </div>

          <div className="selected-type-display">
            {selectedType && (
              <div className="selected-type-card">
                <span className="selected-icon">{selectedType.icon}</span>
                <div className="selected-info">
                  <h4>{selectedType.name}</h4>
                  <p>{language === 'ar' ? 'تم اختيار هذا النوع' : 'This type is selected'}</p>
                </div>
              </div>
            )}
          </div>

          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              {language === 'ar' ? 'إلغاء' : 'Cancel'}
            </button>
            <button type="submit" className="submit-btn">
              {language === 'ar' ? 'إضافة تبرع' : 'Add Donation'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
