import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  translations: Record<string, string>;
}

const translations = {
  en: {
    // App Info
    appName: 'Taleb Teaches Taleb',
    joinApp: 'Join Taleb Teaches Taleb',
    
    // Authentication
    welcomeBack: 'Welcome Back',
    loginDescription: 'Sign in to continue your learning journey',
    createAccount: 'Create Account',
    signUpDescription: 'Join thousands of students learning together',
    continueWithGoogle: 'Continue with Google',
    continueWithFacebook: 'Continue with Facebook',
    or: 'or',
    email: 'Email',
    emailPlaceholder: 'Enter your email',
    password: 'Password',
    passwordPlaceholder: 'Enter your password',
    fullName: 'Full Name',
    namePlaceholder: 'Enter your full name',
    login: 'Login',
    signUp: 'Sign Up',
    forgotPassword: 'Forgot Password?',
    noAccount: "Don't have an account?",
    alreadyHaveAccount: 'Already have an account?',
    iAmA: 'I am a',
    student: 'Student',
    teacher: 'Teacher',

    // Dashboard
    readyToLearn: 'Ready to learn today?',
    whatWouldYouLike: 'What would you like to do?',
    totalSessions: 'Total Sessions',
    avgRating: 'Avg Rating',
    studyTime: 'Study Time',
    recentActivity: 'Recent Activity',
    viewAll: 'View All',
    nextSession: 'Next Session',

    // Menu Items
    aiTutor: 'AI Tutor',
    aiTutorDescription: 'Get instant help with any subject',
    humanTutor: 'Find a Tutor',
    humanTutorDescription: 'Book sessions with expert tutors',
    mySessions: 'My Sessions',
    mySessionsDescription: 'View your upcoming sessions',
    wallet: 'Wallet',
    walletDescription: 'Manage your payments and balance',

    // AI Chat
    online: 'Online',
    selectSubject: 'Select a subject to get started',
    math: 'Math',
    physics: 'Physics',
    english: 'English',
    science: 'Science',
    history: 'History',
    psychology: 'Psychology',
    quickSuggestions: 'Quick suggestions',
    typeMessage: 'Type your message...',

    // Tutors
    tutorProfile: 'Tutor Profile',
    about: 'About',
    subjects: 'Subjects',
    achievements: 'Achievements',
    reviews: 'Reviews',
    students: 'Students',
    responseTime: 'Response Time',
    experience: 'Experience',
    perHour: 'per hour',
    message: 'Message',
    bookSession: 'Book Session',

    // Booking
    selectDate: 'Select Date',
    selectTime: 'Select Time',
    selectDuration: 'Select Duration',
    bookingSummary: 'Booking Summary',
    date: 'Date',
    time: 'Time',
    duration: 'Duration',
    total: 'Total',
    proceedToPayment: 'Proceed to Payment',

    // Feedback
    sessionFeedback: 'Session Feedback',
    rateYourExperience: 'Rate Your Experience',
    wouldYouRecommend: 'Would you recommend this tutor?',
    additionalComments: 'Additional Comments',
    commentPlaceholder: 'Share your thoughts about this session...',
    optionalFeedback: 'Optional - Help us improve the experience',
    submitFeedback: 'Submit Feedback',
    submitting: 'Submitting...',
    skipForNow: 'Skip for now',

    // Wallet
    walletBalance: 'Wallet Balance',
    availableToSpend: 'Available to spend',
    addFunds: 'Add Funds',
    topUpWallet: 'Top up your wallet',
    paymentMethods: 'Payment Methods',
    manageCards: 'Manage your cards',
    transactionHistory: 'Transaction History',
    amount: 'Amount',
    paymentMethod: 'Payment Method',
    processing: 'Processing...',
    totalAdded: 'Total Added',
    totalSpent: 'Total Spent',

    // Common
    welcome: 'Welcome',
    back: 'Back',
    next: 'Next',
    cancel: 'Cancel',
    save: 'Save',
    edit: 'Edit',
    delete: 'Delete',
    confirm: 'Confirm',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    retry: 'Retry'
  },
  ar: {
    // App Info
    appName: 'طالب يدرّس طالب',
    joinApp: 'انضم إلى طالب يدرّس طالب',
    
    // Authentication
    welcomeBack: 'مرحباً بعودتك',
    loginDescription: 'سجل دخولك لمتابعة رحلة التعلم',
    createAccount: 'إنشاء حساب',
    signUpDescription: 'انضم إلى آلاف الطلاب المتعلمين معاً',
    continueWithGoogle: 'المتابعة مع جوجل',
    continueWithFacebook: 'المتابعة مع فيسبوك',
    or: 'أو',
    email: 'البريد الإلكتروني',
    emailPlaceholder: 'أدخل بريدك الإلكتروني',
    password: 'كلمة المرور',
    passwordPlaceholder: 'أدخل كلمة المرور',
    fullName: 'الاسم الكامل',
    namePlaceholder: 'أدخل اسمك الكامل',
    login: 'تسجيل الدخول',
    signUp: 'إنشاء حساب',
    forgotPassword: 'نسيت كلمة المرور؟',
    noAccount: 'ليس لديك حساب؟',
    alreadyHaveAccount: 'لديك حساب بالفعل؟',
    iAmA: 'أنا',
    student: 'طالب',
    teacher: 'مدرس',

    // Dashboard
    readyToLearn: 'مستعد للتعلم اليوم؟',
    whatWouldYouLike: 'ماذا تريد أن تفعل؟',
    totalSessions: 'إجمالي الجلسات',
    avgRating: 'متوسط التقييم',
    studyTime: 'وقت الدراسة',
    recentActivity: 'النشاط الأخير',
    viewAll: 'عرض الكل',
    nextSession: 'الجلسة التالية',

    // Menu Items
    aiTutor: 'المدرس الذكي',
    aiTutorDescription: 'احصل على مساعدة فورية في أي مادة',
    humanTutor: 'البحث عن مدرس',
    humanTutorDescription: 'احجز جلسات مع مدرسين خبراء',
    mySessions: 'جلساتي',
    mySessionsDescription: 'عرض جلساتك القادمة',
    wallet: 'المحفظة',
    walletDescription: 'إدارة مدفوعاتك ورصيدك',

    // AI Chat
    online: 'متصل',
    selectSubject: 'اختر مادة للبدء',
    math: 'الرياضيات',
    physics: 'الفيزياء',
    english: 'الإنجليزية',
    science: 'العلوم',
    history: 'التاريخ',
    psychology: 'علم النفس',
    quickSuggestions: 'اقتراحات سريعة',
    typeMessage: 'اكتب رسالتك...',

    // Tutors
    tutorProfile: 'ملف المدرس',
    about: 'حول',
    subjects: 'المواد',
    achievements: 'الإنجازات',
    reviews: 'التقييمات',
    students: 'الطلاب',
    responseTime: 'وقت الاستجابة',
    experience: 'الخبرة',
    perHour: 'في الساعة',
    message: 'رسالة',
    bookSession: 'حجز جلسة',

    // Booking
    selectDate: 'اختر التاريخ',
    selectTime: 'اختر الوقت',
    selectDuration: 'اختر المدة',
    bookingSummary: 'ملخص الحجز',
    date: 'التاريخ',
    time: 'الوقت',
    duration: 'المدة',
    total: 'الإجمال��',
    proceedToPayment: 'متابعة للدفع',

    // Feedback
    sessionFeedback: 'تقييم الجلسة',
    rateYourExperience: 'قيم تجربتك',
    wouldYouRecommend: 'هل تنصح بهذا المدرس؟',
    additionalComments: 'تعليقات إضافية',
    commentPlaceholder: 'شاركنا أفكارك حول هذه الجلسة...',
    optionalFeedback: 'اختياري - ساعدنا في تحسين التجربة',
    submitFeedback: 'إرسال التقييم',
    submitting: 'جاري الإرسال...',
    skipForNow: 'تخطي الآن',

    // Wallet
    walletBalance: 'رصيد المحفظة',
    availableToSpend: 'متاح للإنفاق',
    addFunds: 'إضافة أموال',
    topUpWallet: 'شحن محفظتك',
    paymentMethods: 'طرق الدفع',
    manageCards: 'إدارة بطاقاتك',
    transactionHistory: 'تاريخ المعاملات',
    amount: 'المبلغ',
    paymentMethod: 'طريقة الدفع',
    processing: 'جاري المعالجة...',
    totalAdded: 'إجمالي المضاف',
    totalSpent: 'إجمالي المنفق',

    // Common
    welcome: 'مرحباً',
    back: 'رجوع',
    next: 'التالي',
    cancel: 'إلغاء',
    save: 'حفظ',
    edit: 'تعديل',
    delete: 'حذف',
    confirm: 'تأكيد',
    loading: 'جاري التحميل...',
    error: 'خطأ',
    success: 'نجح',
    retry: 'إعادة المحاولة'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ar' : 'en');
  };

  // Update HTML direction and lang attributes when language changes
  useEffect(() => {
    document.documentElement.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', language);
  }, [language]);

  const value = {
    language,
    setLanguage,
    toggleLanguage,
    translations: translations[language]
  };

  return (
    <LanguageContext.Provider value={value}>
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