import { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useUser } from '../contexts/UserContext';
import { LanguageThemeToggle } from './LanguageThemeToggle';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { ArrowLeft, Mail, Lock, User, Eye, EyeOff, GraduationCap, BookOpen, Users } from 'lucide-react';

interface RegisterScreenProps {
  onNavigate: (screen: string) => void;
}

export function RegisterScreen({ onNavigate }: RegisterScreenProps) {
  const { theme } = useTheme();
  const { language, translations } = useLanguage();
  const { register } = useUser();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student'
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleRoleSelect = (role: string) => {
    setFormData(prev => ({ ...prev, role }));
  };

  const handleSignUp = async () => {
    if (!formData.name || !formData.email || !formData.password || !formData.role) {
      return;
    }

    setIsLoading(true);
    
    try {
      const success = await register(formData, formData.password);
      if (success) {
        onNavigate('profile-setup');
      }
    } catch (error) {
      console.error('Registration failed:', error);
    }
    
    setIsLoading(false);
  };

  const handleSocialSignUp = (provider: string) => {
    // Handle social registration logic here
    console.log(`Sign up with ${provider}`);
    onNavigate('profile-setup');
  };

  const isFormValid = formData.name && formData.email && formData.password && formData.role;

  const roleOptions = [
    {
      value: 'student',
      label: language === 'ar' ? 'طالب' : 'Student',
      description: language === 'ar' ? 'أريد التعلم والحصول على المساعدة' : 'I want to learn and get help',
      icon: GraduationCap,
      color: 'blue'
    },
    {
      value: 'teacher',
      label: language === 'ar' ? 'معلم' : 'Teacher',
      description: language === 'ar' ? 'أريد تدريس ومراقبة الطلاب' : 'I want to teach and monitor students',
      icon: BookOpen,
      color: 'green'
    },
    {
      value: 'parent',
      label: language === 'ar' ? 'ولي أمر' : 'Parent',
      description: language === 'ar' ? 'أريد مراقبة تقدم طفلي' : 'I want to monitor my child\'s progress',
      icon: Users,
      color: 'purple'
    }
  ];

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-green-50'}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => onNavigate('landing')}
          className="rounded-full"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <LanguageThemeToggle />
      </div>

      {/* Main Content */}
      <div className="flex items-center justify-center px-4 py-8">
        <Card className="w-full max-w-md shadow-xl border-0">
          <CardHeader className="text-center space-y-2">
            <CardTitle className="text-2xl bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              {language === 'ar' ? 'انضم إلى ديجيتوبيا' : 'Join Digitopia'}
            </CardTitle>
            <CardDescription>
              {language === 'ar' 
                ? 'انضم إلى آلاف الطلاب المتعلمين معاً' 
                : 'Join thousands of students learning together'
              }
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Social Sign Up Buttons */}
            <div className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full h-12 rounded-xl border-2"
                onClick={() => handleSocialSignUp('google')}
              >
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">G</span>
                  </div>
                  {translations.continueWithGoogle}
                </div>
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full h-12 rounded-xl border-2"
                onClick={() => handleSocialSignUp('facebook')}
              >
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">f</span>
                  </div>
                  {translations.continueWithFacebook}
                </div>
              </Button>
            </div>

            <div className="relative">
              <Separator />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-4 text-sm text-muted-foreground">
                {translations.or}
              </span>
            </div>

            {/* Registration Form */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">{translations.fullName}</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="name"
                    type="text"
                    placeholder={language === 'ar' ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="pl-10 h-12 rounded-xl"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">{translations.email}</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder={translations.emailPlaceholder}
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="pl-10 h-12 rounded-xl"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">{translations.password}</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder={translations.passwordPlaceholder}
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="pl-10 pr-10 h-12 rounded-xl"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-6 w-6"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              {/* Role Selection */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">
                  {language === 'ar' ? 'أنا' : 'I am a'}
                </Label>
                <div className="space-y-3">
                  {roleOptions.map((option) => {
                    const IconComponent = option.icon;
                    const isSelected = formData.role === option.value;
                    
                    return (
                      <div 
                        key={option.value}
                        onClick={() => handleRoleSelect(option.value)}
                        className={`
                          flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all duration-200
                          ${isSelected 
                            ? `border-${option.color}-600 bg-${option.color}-50 dark:bg-${option.color}-950/20` 
                            : 'border-border hover:bg-muted/50'
                          }
                        `}
                      >
                        <div className="flex items-center gap-3 flex-1">
                          <IconComponent 
                            className={`h-6 w-6 ${
                              option.color === 'blue' ? 'text-blue-600' :
                              option.color === 'green' ? 'text-green-600' :
                              'text-purple-600'
                            }`} 
                          />
                          <div className="flex-1">
                            <div className="text-sm font-medium">{option.label}</div>
                            <div className="text-xs text-muted-foreground">
                              {option.description}
                            </div>
                          </div>
                        </div>
                        <div className={`
                          w-4 h-4 rounded-full border-2 flex items-center justify-center
                          ${isSelected 
                            ? `border-${option.color}-600 bg-${option.color}-600` 
                            : 'border-muted-foreground'
                          }
                        `}>
                          {isSelected && (
                            <div className="w-2 h-2 rounded-full bg-white" />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <Button 
                onClick={handleSignUp}
                disabled={!isFormValid || isLoading}
                className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    {language === 'ar' ? 'جاري الإنشاء...' : 'Creating...'}
                  </div>
                ) : (
                  language === 'ar' ? 'إنشاء حساب' : 'Create Account'
                )}
              </Button>
            </div>

            {/* Footer */}
            <div className="text-center">
              <div className="text-sm text-muted-foreground">
                {language === 'ar' ? 'لديك حساب بالفعل؟' : 'Already have an account?'}{' '}
                <Button 
                  variant="link" 
                  className="p-0 h-auto text-blue-600 hover:text-blue-700"
                  onClick={() => onNavigate('login')}
                >
                  {translations.login}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}