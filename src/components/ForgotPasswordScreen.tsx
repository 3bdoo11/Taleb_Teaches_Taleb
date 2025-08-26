import { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageThemeToggle } from './LanguageThemeToggle';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { ArrowLeft, Mail, CheckCircle, AlertCircle } from 'lucide-react';

interface ForgotPasswordScreenProps {
  onNavigate: (screen: string) => void;
}

export function ForgotPasswordScreen({ onNavigate }: ForgotPasswordScreenProps) {
  const { theme } = useTheme();
  const { language } = useLanguage();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleResetPassword = async () => {
    if (!email.trim()) {
      setError(language === 'ar' ? 'يرجى إدخال البريد الإلكتروني' : 'Please enter your email address');
      return;
    }

    if (!validateEmail(email)) {
      setError(language === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح' : 'Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Simulate API call for password reset
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real app, this would call your backend API
      console.log('Password reset email sent to:', email);
      
      setIsSuccess(true);
    } catch (error) {
      console.error('Password reset failed:', error);
      setError(language === 'ar' ? 'حدث خطأ أثناء إرسال رابط إعادة تعيين كلمة المرور' : 'An error occurred while sending the reset link');
    }

    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isLoading && !isSuccess) {
      handleResetPassword();
    }
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-green-50'}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => onNavigate('login')}
          className="rounded-full"
          disabled={isLoading}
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
              {language === 'ar' ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}
            </CardTitle>
            <CardDescription>
              {language === 'ar' 
                ? 'لا تقلق! أدخل بريدك الإلكتروني وسنرسل لك رابط إعادة تعيين كلمة المرور'
                : 'No worries! Enter your email address and we\'ll send you a reset link'
              }
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Error Alert */}
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Success State */}
            {isSuccess ? (
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-lg">
                    {language === 'ar' ? 'تم إرسال الرابط!' : 'Link Sent!'}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {language === 'ar' 
                      ? `لقد أرسلنا رابط إعادة تعيين كلمة المرور إلى ${email}`
                      : `We've sent a password reset link to ${email}`
                    }
                  </p>
                </div>

                <div className="space-y-3">
                  <Button 
                    onClick={() => onNavigate('login')}
                    className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
                  >
                    {language === 'ar' ? 'العودة لتسجيل الدخول' : 'Back to Login'}
                  </Button>
                  
                  <Button 
                    variant="outline"
                    onClick={() => {
                      setIsSuccess(false);
                      setEmail('');
                      setError('');
                    }}
                    className="w-full h-12 rounded-xl"
                  >
                    {language === 'ar' ? 'إرسال مرة أخرى' : 'Send Again'}
                  </Button>
                </div>
              </div>
            ) : (
              /* Reset Form */
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">
                    {language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder={language === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email address'}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      onKeyPress={handleKeyPress}
                      className="pl-10 h-12 rounded-xl"
                      disabled={isLoading}
                      autoComplete="email"
                    />
                  </div>
                </div>

                <Button 
                  onClick={handleResetPassword}
                  disabled={!email.trim() || isLoading}
                  className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      {language === 'ar' ? 'جاري الإرسال...' : 'Sending...'}
                    </div>
                  ) : (
                    language === 'ar' ? 'إرسال رابط إعادة التعيين' : 'Send Reset Link'
                  )}
                </Button>

                {/* Instructions */}
                <div className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                  <p className="mb-2">
                    {language === 'ar' ? 'تذكر:' : 'Remember:'}
                  </p>
                  <ul className="space-y-1 text-xs">
                    <li>• {language === 'ar' ? 'تحقق من مجلد الرسائل غير المرغوب فيها' : 'Check your spam folder'}</li>
                    <li>• {language === 'ar' ? 'الرابط صالح لمدة 15 دقيقة' : 'The link expires in 15 minutes'}</li>
                    <li>• {language === 'ar' ? 'تواصل معنا إذا لم تستلم الرسالة' : 'Contact us if you don\'t receive the email'}</li>
                  </ul>
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="text-center">
              <div className="text-sm text-muted-foreground">
                {language === 'ar' ? 'تذكرت كلمة المرور؟' : 'Remember your password?'}{' '}
                <Button 
                  variant="link" 
                  className="p-0 h-auto text-blue-600 hover:text-blue-700"
                  onClick={() => onNavigate('login')}
                  disabled={isLoading}
                >
                  {language === 'ar' ? 'تسجيل الدخول' : 'Sign In'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}