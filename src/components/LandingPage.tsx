import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { LanguageThemeToggle } from './LanguageThemeToggle';
import { useLanguage } from '../contexts/LanguageContext';
import { BookOpen, Users, Brain, Star, Clock, Shield } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (screen: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const { language, translations } = useLanguage();

  const features = [
    {
      icon: <Users className="h-8 w-8 text-blue-500" />,
      title: language === 'ar' ? 'التعلم بين الأقران' : 'Peer-to-Peer Learning',
      description: language === 'ar' 
        ? 'تواصل مع زملائك الطلاب الذين يتفوقون في المواد التي تحتاج المساعدة فيها'
        : 'Connect with fellow students who excel in subjects you need help with.'
    },
    {
      icon: <Brain className="h-8 w-8 text-green-500" />,
      title: language === 'ar' ? 'المدرس الذكي' : 'AI-Powered Tutor',
      description: language === 'ar'
        ? 'احصل على مساعدة فورية من مدرسنا الذكي المتاح على مدار الساعة'
        : 'Get instant help from our intelligent AI tutor available 24/7.'
    },
    {
      icon: <Clock className="h-8 w-8 text-purple-500" />,
      title: language === 'ar' ? 'جدولة مرنة' : 'Flexible Scheduling',
      description: language === 'ar'
        ? 'احجز جلسات تناسب جدولك مع تكامل سهل مع التقويم'
        : 'Book sessions that fit your schedule with easy calendar integration.'
    },
    {
      icon: <Shield className="h-8 w-8 text-red-500" />,
      title: language === 'ar' ? 'آمن ومحمي' : 'Safe & Secure',
      description: language === 'ar'
        ? 'طلاب موثقون، مدفوعات آمنة، وبيئة تعلم محمية'
        : 'Verified students, secure payments, and protected learning environment.'
    }
  ];

  const testimonials = [
    {
      name: language === 'ar' ? 'سارة أحمد' : 'Sarah Ahmed',
      text: language === 'ar'
        ? 'وجدت مدرس رياضيات رائع ساعدني في تحسين درجاتي بشكل كبير!'
        : 'Found an amazing math tutor who helped me improve my grades significantly!',
      rating: 5
    },
    {
      name: language === 'ar' ? 'محمد علي' : 'Mohamed Ali',
      text: language === 'ar'
        ? 'المدرس الذكي مفيد جداً للأسئلة السريعة والشروحات'
        : 'The AI tutor is incredibly helpful for quick questions and explanations.',
      rating: 5
    },
    {
      name: language === 'ar' ? 'ليلى حسن' : 'Layla Hassan',
      text: language === 'ar'
        ? 'أحب كم هو سهل جدولة الجلسات مع الطلاب الآخرين'
        : 'Love how easy it is to schedule sessions with other students.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl">
              {language === 'ar' ? 'طالب يعلم طالب' : 'Taleb Teaches Taleb'}
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="hover:text-blue-500 transition-colors">
              {language === 'ar' ? 'المميزات' : 'Features'}
            </a>
            <a href="#pricing" className="hover:text-blue-500 transition-colors">
              {language === 'ar' ? 'الأسعار' : 'Pricing'}
            </a>
            <a href="#contact" className="hover:text-blue-500 transition-colors">
              {language === 'ar' ? 'تواصل' : 'Contact'}
            </a>
            <LanguageThemeToggle />
          </nav>
          <div className="md:hidden">
            <LanguageThemeToggle />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl mb-6 bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
          {language === 'ar' ? 'طالب يعلم طالب' : 'Taleb Teaches Taleb'}
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
          {language === 'ar' 
            ? 'منصة تعليمية حديثة تربط الطلاب للتعلم معاً وتحسين درجاتهم'
            : 'Modern peer-to-peer learning platform connecting students to learn together and improve their grades'
          }
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 text-lg"
            onClick={() => onNavigate('register')}
          >
            {language === 'ar' ? 'إنشاء حساب' : 'Get Started'}
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="px-8 py-4 text-lg"
            onClick={() => onNavigate('login')}
          >
            {translations.login}
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-4xl text-center mb-12">
          {language === 'ar' 
            ? 'لماذا تختار طالب يعلم طالب؟' 
            : 'Why Choose Taleb Teaches Taleb?'
          }
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 dark:bg-gray-800 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl text-center mb-12">
            {language === 'ar' ? 'كيف يعمل' : 'How It Works'}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl">1</span>
              </div>
              <h3 className="text-lg mb-2">
                {language === 'ar' ? 'سجل حساب' : 'Sign Up'}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {language === 'ar' 
                  ? 'أنشئ حسابك وأخبرنا ما تريد تعلمه'
                  : 'Create your account and tell us what you want to learn'
                }
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl">2</span>
              </div>
              <h3 className="text-lg mb-2">
                {language === 'ar' ? 'ابحث عن مدرس' : 'Find a Tutor'}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {language === 'ar'
                  ? 'تصفح وتواصل مع مدرسين طلاب موثقين'
                  : 'Browse and connect with verified student tutors'
                }
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl">3</span>
              </div>
              <h3 className="text-lg mb-2">
                {language === 'ar' ? 'ابدأ التعلم' : 'Start Learning'}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {language === 'ar'
                  ? 'احجز جلسات وابدأ في تحسين درجاتك'
                  : 'Book sessions and start improving your grades'
                }
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-4xl text-center mb-12">
          {language === 'ar' ? 'ماذا يقول الطلاب' : 'What Students Say'}
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4">"{testimonial.text}"</p>
                <p>- {testimonial.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-500 to-green-500 py-20">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl mb-6">
            {language === 'ar' ? 'مستعد لبدء التعلم؟' : 'Ready to Start Learning?'}
          </h2>
          <p className="text-xl mb-8 opacity-90">
            {language === 'ar'
              ? 'انضم إلى آلاف الطلاب الذين يحسنون درجاتهم بالفعل'
              : 'Join thousands of students already improving their grades'
            }
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            className="px-8 py-4 text-lg"
            onClick={() => onNavigate('register')}
          >
            {language === 'ar' ? 'إنشاء حساب' : 'Get Started'}
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <BookOpen className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg">
              {language === 'ar' ? 'طالب يعلم طالب' : 'Taleb Teaches Taleb'}
            </span>
          </div>
          <p className="text-gray-400 mb-4">
            {language === 'ar' 
              ? '© 2024 طالب يعلم طالب. جميع الحقوق محفوظة.'
              : '© 2024 Taleb Teaches Taleb. All rights reserved.'
            }
          </p>
          <button 
            onClick={() => onNavigate('debug')}
            className="text-xs text-gray-500 hover:text-gray-400 transition-colors"
          >
            System Debug
          </button>
        </div>
      </footer>
    </div>
  );
}