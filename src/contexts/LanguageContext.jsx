import { createContext, useContext, useState } from 'react';

const translations = {
  ar: {
    // Navigation
    appName: '🍽️ Meals of Mercy',
    home: 'الرئيسية',
    donations: 'التبرعات',
    addDonation: '🍽️ إضافة تبرع طعام',
    addClothingDonation: '👕 تبرع بالملابس',
    requestDonation: 'طلب تبرع',
    myPlan: 'مخططي',
    login: 'تسجيل الدخول',
    logout: 'خروج',
    
    // Banner
    mainTitle: 'شارك طعامك وساعد غيرك',
    subtitle: 'لا تدع الطعام يذهب سدى، ساعد المحتاجين',
    addDonationBtn: 'إضافة تبرع',
    viewDonationsBtn: 'عرض تبرعات',
    
    // Stats
    availableDonations: 'تبرع متاح',
    reservedDonations: 'تبرع محجوز',
    utilizationRate: 'معدل الاستفادة',
    
    // Features
    extraContribution: 'إسهام زائد',
    requestReceipt: 'طلب استلام',
    helpNeedy: 'ساعد المحتاجين',
    
    // Donation section
    availableDonationsTitle: 'التبرعات المتاحة',
    all: 'الكل',
    meals: 'وجبات',
    bakedGoods: 'مخبوزات',
    vegetables: 'خضروات',
    fruits: 'فواكه',
    
    // Donation details
    location: 'الموقع',
    donor: 'المتبرع',
    quantity: 'الكمية',
    description: 'وصف',
    requestReceiptBtn: 'طلب استلام',
    reserved: 'محجوز',
    completed: 'تم الاستلام',
    available: 'متاح',
    
    // Forms
    emailAddress: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    userType: 'نوع المستخدم',
    donorType: 'متبرع',
    recipient: 'مستلم',
    charity: 'جمعية خيرية',
    foodType: 'نوع الطعام',
    category: 'التصنيف',
    expiryDate: 'تاريخ انتهاء الصلاحية',
    expiryTime: 'وقت انتهاء الصلاحية',
    additionalDescription: 'وصف إضافي (اختياري)',
    cancel: 'إلغاء',
    submit: 'إرسال',
    
    // Login/Register
    signIn: 'تسجيل الدخول',
    dontHaveAccount: 'ليس لديك حساب؟',
    createNewAccount: 'إنشاء حساب جديد',
    
    // Notifications
    notifications: 'الإشعارات',
    newDonationNearby: 'تبرع جديد قريب منك!',
    requestAccepted: 'تم قبول طلبك',
    expiryWarning: 'تنبيه انتهاء الصلاحية',
    
    // Rating
    rateThisDonation: 'قيم هذا التبرع',
    selectRating: 'اختر تقييمك',
    excellent: 'ممتاز',
    veryGood: 'جيد جداً',
    good: 'جيد',
    bad: 'سيء',
    veryBad: 'سيء جداً',
    submitRating: 'إرسال التقييم',
    thankForRating: 'شكراً لتقييمك!',
    ratingSubmitted: 'تم إرسال تقييمك بنجاح',
    
    // Timer
    timeRemaining: 'متبقي',
    expired: 'انتهت الصلاحية',
    days: 'يوم',
    hours: 'ساعة',
    minutes: 'دقيقة',
    seconds: 'ثانية',
    expiresSoon: 'سينتهي قريباً'
  },
  en: {
    // Navigation
    appName: '🍽️ Meals of Mercy',
    home: 'Home',
    donations: 'Donations',
    addDonation: '🍽️ Add Food Donation',
    addClothingDonation: '👕 Clothing Donation',
    requestDonation: 'Request Donation',
    myPlan: 'My Plan',
    login: 'Login',
    logout: 'Logout',
    
    // Banner
    mainTitle: 'Share Your Food and Help Others',
    subtitle: 'Don\'t let food go to waste, help those in need',
    addDonationBtn: 'Add Donation',
    viewDonationsBtn: 'View Donations',
    
    // Stats
    availableDonations: 'Available Donation',
    reservedDonations: 'Reserved Donation',
    utilizationRate: 'Utilization Rate',
    
    // Features
    extraContribution: 'Extra Contribution',
    requestReceipt: 'Request Receipt',
    helpNeedy: 'Help the Needy',
    
    // Donation section
    availableDonationsTitle: 'Available Donations',
    all: 'All',
    meals: 'Meals',
    bakedGoods: 'Baked Goods',
    vegetables: 'Vegetables',
    fruits: 'Fruits',
    
    // Donation details
    location: 'Location',
    donor: 'Donor',
    quantity: 'Quantity',
    description: 'Description',
    requestReceiptBtn: 'Request Receipt',
    reserved: 'Reserved',
    completed: 'Completed',
    available: 'Available',
    
    // Forms
    emailAddress: 'Email Address',
    password: 'Password',
    userType: 'User Type',
    donorType: 'Donor',
    recipient: 'Recipient',
    charity: 'Charity',
    foodType: 'Food Type',
    category: 'Category',
    expiryDate: 'Expiry Date',
    expiryTime: 'Expiry Time',
    additionalDescription: 'Additional Description (Optional)',
    cancel: 'Cancel',
    submit: 'Submit',
    
    // Login/Register
    signIn: 'Sign In',
    dontHaveAccount: 'Don\'t have an account?',
    createNewAccount: 'Create New Account',
    
    // Notifications
    notifications: 'Notifications',
    newDonationNearby: 'New donation nearby!',
    requestAccepted: 'Your request was accepted',
    expiryWarning: 'Expiry Warning',
    
    // Rating
    rateThisDonation: 'Rate This Donation',
    selectRating: 'Select Your Rating',
    excellent: 'Excellent',
    veryGood: 'Very Good',
    good: 'Good',
    bad: 'Bad',
    veryBad: 'Very Bad',
    submitRating: 'Submit Rating',
    thankForRating: 'Thank you for your rating!',
    ratingSubmitted: 'Your rating has been submitted successfully',
    
    // Timer
    timeRemaining: 'Time Remaining',
    expired: 'Expired',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Minutes',
    seconds: 'Seconds',
    expiresSoon: 'Expires soon'
  }
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('ar');
  
  const t = (key) => {
    return translations[language][key] || key;
  };
  
  const changeLanguage = (lang) => {
    setLanguage(lang);
    // Update document direction
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };
  
  return (
    <LanguageContext.Provider value={{ language, t, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
