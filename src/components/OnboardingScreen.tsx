import { Button } from './ui/button';
import { LanguageThemeToggle } from './LanguageThemeToggle';
import { useLanguage } from '../contexts/LanguageContext';
import { BookOpen, Users, Brain, Star } from 'lucide-react';

interface OnboardingScreenProps {
  onNavigate: (screen: string) => void;
}

export function OnboardingScreen({ onNavigate }: OnboardingScreenProps) {
  const { language, translations } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-green-500 flex flex-col">
      {/* Header */}
      <div className="flex justify-end p-4">
        <LanguageThemeToggle />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center text-white">
        {/* Logo */}
        <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-8">
          <BookOpen className="h-12 w-12 text-white" />
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          {translations.appName}
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl mb-12 opacity-90 max-w-md">
          {language === 'ar' 
            ? 'منصة تعليمية حديثة تربط الطلاب للتعلم معاً' 
            : 'Modern peer-to-peer learning platform'
          }
        </p>

        {/* Features Icons */}
        <div className="flex justify-center gap-8 mb-12">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-2">
              <Users className="h-8 w-8 text-white" />
            </div>
            <span className="text-sm">{language === 'ar' ? 'التعلم بين الأقران' : 'Peer Learning'}</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-2">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <span className="text-sm">{language === 'ar' ? 'المدرس الذكي' : 'AI Tutor'}</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-2">
              <Star className="h-8 w-8 text-white" />
            </div>
            <span className="text-sm">{language === 'ar' ? 'الأعلى تقييماً' : 'Top Rated'}</span>
          </div>
        </div>

        {/* CTA Button */}
        <Button 
          size="lg"
          className="bg-white text-blue-600 hover:bg-gray-100 px-12 py-4 text-lg font-semibold rounded-full shadow-lg"
          onClick={() => onNavigate('register')}
        >
          {language === 'ar' ? 'ابدأ الآن' : 'Get Started'}
        </Button>

        {/* Login Link */}
        <button 
          className="mt-6 text-white/80 hover:text-white transition-colors underline"
          onClick={() => onNavigate('login')}
        >
          {translations.login}
        </button>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-white/10 rounded-full blur-xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
    </div>
  );
}