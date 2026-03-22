import { useState } from 'react';
import './AddDonationForm.css';

export default function AddDonationForm({ onClose, onAddDonation }) {
  const [donationType, setDonationType] = useState('food'); // food or clothing
  const [formData, setFormData] = useState({
    // Food fields
    foodType: '',
    quantity: '',
    unit: 'وجبات',
    location: '',
    expiryDate: '',
    expiryTime: '',
    description: '',
    category: 'وجبات',
    // Clothing fields
    clothingType: '',
    size: '',
    condition: 'جديد',
    gender: 'للجميع'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    let newDonation = {
      id: Date.now(),
      donationType,
      status: 'متاح',
      createdAt: new Date(),
      location: formData.location,
      description: formData.description
    };

    if (donationType === 'food') {
      newDonation = {
        ...newDonation,
        foodType: formData.foodType,
        quantity: formData.quantity,
        unit: formData.unit,
        category: formData.category,
        expiryDate: formData.expiryDate,
        expiryTime: formData.expiryTime,
        image: getFoodEmoji(formData.category)
      };
    } else {
      newDonation = {
        ...newDonation,
        clothingType: formData.clothingType,
        size: formData.size,
        condition: formData.condition,
        gender: formData.gender,
        image: getClothingEmoji(formData.clothingType)
      };
    }

    onAddDonation(newDonation);
    onClose();
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleDonationTypeChange = (type) => {
    setDonationType(type);
    // Reset form data when switching types
    setFormData({
      foodType: '',
      quantity: '',
      unit: 'وجبات',
      location: '',
      expiryDate: '',
      expiryTime: '',
      description: '',
      category: 'وجبات',
      clothingType: '',
      size: '',
      condition: 'جديد',
      gender: 'للجميع'
    });
  };

  const getFoodEmoji = (category) => {
    const emojis = {
      'وجبات': '🍗',
      'مخبوزات': '🍞',
      'خضروات': '🥬',
      'فواكه': '🍎',
      'مشروبات': '🥤',
      'أخرى': '📦'
    };
    return emojis[category] || '📦';
  };

  const getClothingEmoji = (clothingType) => {
    const emojis = {
      'قميص': '👔',
      'بنطال': '👖',
      'فستان': '👗',
      'جاكيت': '🧥',
      'حذاء': '👟',
      'معطف': '🥼',
      'بلوزة': '👚',
      'تنورة': '👘',
      'أخرى': '👕'
    };
    return emojis[clothingType] || '👕';
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>إضافة تبرع جديد</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit} className="donation-form">
          {/* اختيار نوع التبرع */}
          <div className="donation-type-selector">
            <label>نوع التبرع:</label>
            <div className="type-buttons">
              <button
                type="button"
                className={`type-btn ${donationType === 'food' ? 'active' : ''}`}
                onClick={() => handleDonationTypeChange('food')}
              >
                🍽️ طعام
              </button>
              <button
                type="button"
                className={`type-btn ${donationType === 'clothing' ? 'active' : ''}`}
                onClick={() => handleDonationTypeChange('clothing')}
              >
                👕 ملابس
              </button>
            </div>
          </div>

          {/* حقول الطعام */}
          {donationType === 'food' && (
            <div className="food-fields">
              <div className="form-row">
                <div className="form-group">
                  <label>نوع الطعام</label>
                  <input
                    type="text"
                    name="foodType"
                    placeholder="مثال: دجاج وأرز"
                    value={formData.foodType}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>التصنيف</label>
                  <select name="category" value={formData.category} onChange={handleChange}>
                    <option value="وجبات">وجبات</option>
                    <option value="مخبوزات">مخبوزات</option>
                    <option value="خضروات">خضروات</option>
                    <option value="فواكه">فواكه</option>
                    <option value="مشروبات">مشروبات</option>
                    <option value="أخرى">أخرى</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>الكمية</label>
                  <input
                    type="number"
                    name="quantity"
                    placeholder="الكمية"
                    value={formData.quantity}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>الوحدة</label>
                  <select name="unit" value={formData.unit} onChange={handleChange}>
                    <option value="وجبات">وجبات</option>
                    <option value="كيلوجرام">كيلوجرام</option>
                    <option value="قطع">قطع</option>
                    <option value="علب">علب</option>
                    <option value="زجاجات">زجاجات</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>تاريخ انتهاء الصلاحية</label>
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
                  <label>وقت انتهاء الصلاحية</label>
                  <input
                    type="time"
                    name="expiryTime"
                    value={formData.expiryTime}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {/* حقول الملابس */}
          {donationType === 'clothing' && (
            <div className="clothing-fields">
              <div className="form-row">
                <div className="form-group">
                  <label>نوع الملابس</label>
                  <select name="clothingType" value={formData.clothingType} onChange={handleChange} required>
                    <option value="">اختر نوع الملابس</option>
                    <option value="قميص">قميص</option>
                    <option value="بنطال">بنطال</option>
                    <option value="فستان">فستان</option>
                    <option value="جاكيت">جاكيت</option>
                    <option value="حذاء">حذاء</option>
                    <option value="معطف">معطف</option>
                    <option value="بلوزة">بلوزة</option>
                    <option value="تنورة">تنورة</option>
                    <option value="أخرى">أخرى</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>المقاس</label>
                  <select name="size" value={formData.size} onChange={handleChange} required>
                    <option value="">اختر المقاس</option>
                    <option value="XS">XS</option>
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                    <option value="XL">XL</option>
                    <option value="XXL">XXL</option>
                    <option value="3XL">3XL</option>
                    <option value="4XL">4XL</option>
                    <option value="مقاس واحد">مقاس واحد</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>الحالة</label>
                  <select name="condition" value={formData.condition} onChange={handleChange} required>
                    <option value="جديد">جديد</option>
                    <option value="مثل الجديد">مثل الجديد</option>
                    <option value="جيد جداً">جيد جداً</option>
                    <option value="جيد">جيد</option>
                    <option value="مقبول">مقبول</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>لمن؟</label>
                  <select name="gender" value={formData.gender} onChange={handleChange} required>
                    <option value="للرجال">للرجال</option>
                    <option value="للنساء">للنساء</option>
                    <option value="للأطفال">للأطفال</option>
                    <option value="للجميع">للجميع</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>الكمية</label>
                  <input
                    type="number"
                    name="quantity"
                    placeholder="عدد القطع"
                    value={formData.quantity}
                    onChange={handleChange}
                    required
                    min="1"
                  />
                </div>
              </div>
            </div>
          )}

          {/* حقول مشتركة */}
          <div className="form-row">
            <div className="form-group full-width">
              <label>الموقع</label>
              <input
                type="text"
                name="location"
                placeholder="الموقع أو العنوان"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group full-width">
              <label>وصف إضافي (اختياري)</label>
              <textarea
                name="description"
                placeholder="أضف وصفاً للتبرع..."
                value={formData.description}
                onChange={handleChange}
                rows="3"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              إلغاء
            </button>
            <button type="submit" className="submit-btn">
              إضافة التبرع
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
