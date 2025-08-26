import { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageThemeToggle } from './LanguageThemeToggle';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { 
  ArrowLeft, 
  Star, 
  ThumbsUp, 
  ThumbsDown, 
  Send,
  User,
  Heart
} from 'lucide-react';

interface FeedbackScreenProps {
  onNavigate: (screen: string) => void;
}

export function FeedbackScreen({ onNavigate }: FeedbackScreenProps) {
  const { theme } = useTheme();
  const { language, translations } = useLanguage();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [recommendation, setRecommendation] = useState('');
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleStarClick = (starRating: number) => {
    setRating(starRating);
  };

  const handleStarHover = (starRating: number) => {
    setHoveredRating(starRating);
  };

  const handleSubmit = async () => {
    if (rating === 0) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    onNavigate('dashboard');
  };

  const ratingLabels = language === 'ar' ? [
    '', // 0 stars
    'ضعيف',
    'مقبول', 
    'جيد',
    'جيد جداً',
    'ممتاز'
  ] : [
    '', // 0 stars
    'Poor',
    'Fair', 
    'Good',
    'Very Good',
    'Excellent'
  ];

  const currentRating = hoveredRating || rating;

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-green-50'}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => onNavigate('dashboard')}
          className="rounded-full"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg">{translations.sessionFeedback}</h1>
        <LanguageThemeToggle />
      </div>

      <div className="p-4 space-y-6">
        {/* Session Info */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src="" />
                <AvatarFallback className="text-lg bg-gradient-to-r from-blue-600 to-green-600 text-white">
                  AH
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1">
                <h3 className="text-xl mb-1">
                  {language === 'ar' ? 'أحمد حسن' : 'Ahmed Hassan'}
                </h3>
                <p className="text-muted-foreground mb-2">
                  {language === 'ar' ? 'جلسة رياضيات' : 'Mathematics Session'}
                </p>
                <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                  {language === 'ar' ? 'تمت الجلسة' : 'Session Completed'}
                </Badge>
              </div>
              
              <div className="text-right">
                <div className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'المدة' : 'Duration'}
                </div>
                <div className="text-lg">
                  {language === 'ar' ? 'ساعة واحدة' : '1 hour'}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Rating Section */}
        <Card>
          <CardHeader>
            <CardTitle className="text-center">
              {translations.rateYourExperience}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Star Rating */}
            <div className="text-center space-y-4">
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => handleStarClick(star)}
                    onMouseEnter={() => handleStarHover(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    className="transition-all duration-200 hover:scale-110"
                  >
                    <Star
                      className={`h-12 w-12 transition-colors duration-200 ${
                        star <= currentRating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300 hover:text-yellow-200'
                      }`}
                    />
                  </button>
                ))}
              </div>
              
              {currentRating > 0 && (
                <div className="space-y-2">
                  <p className="text-xl">{ratingLabels[currentRating]}</p>
                  <p className="text-sm text-muted-foreground">
                    {language === 'ar' 
                      ? `${currentRating} من 5 نجوم`
                      : `${currentRating} out of 5 stars`
                    }
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recommendation */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-5 w-5" />
              {translations.wouldYouRecommend}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={recommendation} onValueChange={setRecommendation}>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <RadioGroupItem value="yes" id="yes" className="peer sr-only" />
                  <Label
                    htmlFor="yes"
                    className={`flex flex-col items-center justify-center p-6 border-2 rounded-xl cursor-pointer transition-colors ${
                      recommendation === 'yes'
                        ? 'border-green-600 bg-green-50 dark:bg-green-950/20'
                        : 'border-border hover:bg-muted/50'
                    }`}
                  >
                    <ThumbsUp className="h-8 w-8 mb-2 text-green-600" />
                    <span className="text-lg">{language === 'ar' ? 'نعم' : 'Yes'}</span>
                    <span className="text-sm text-muted-foreground">
                      {language === 'ar' ? 'أنصح به' : 'I would recommend'}
                    </span>
                  </Label>
                </div>
                
                <div className="relative">
                  <RadioGroupItem value="no" id="no" className="peer sr-only" />
                  <Label
                    htmlFor="no"
                    className={`flex flex-col items-center justify-center p-6 border-2 rounded-xl cursor-pointer transition-colors ${
                      recommendation === 'no'
                        ? 'border-red-600 bg-red-50 dark:bg-red-950/20'
                        : 'border-border hover:bg-muted/50'
                    }`}
                  >
                    <ThumbsDown className="h-8 w-8 mb-2 text-red-600" />
                    <span className="text-lg">{language === 'ar' ? 'لا' : 'No'}</span>
                    <span className="text-sm text-muted-foreground">
                      {language === 'ar' ? 'لا أنصح به' : 'I wouldn\'t recommend'}
                    </span>
                  </Label>
                </div>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Comments */}
        <Card>
          <CardHeader>
            <CardTitle>{translations.additionalComments}</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder={translations.commentPlaceholder}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="min-h-[120px] resize-none"
            />
            <p className="text-sm text-muted-foreground mt-2">
              {translations.optionalFeedback}
            </p>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <Button 
          onClick={handleSubmit}
          disabled={rating === 0 || isSubmitting}
          className="w-full h-12 rounded-xl bg-green-600 hover:bg-green-700 disabled:opacity-50"
        >
          {isSubmitting ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              {translations.submitting}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Send className="h-4 w-4" />
              {translations.submitFeedback}
            </div>
          )}
        </Button>

        {/* Skip Option */}
        <div className="text-center">
          <Button 
            variant="ghost" 
            onClick={() => onNavigate('dashboard')}
            className="text-muted-foreground"
          >
            {translations.skipForNow}
          </Button>
        </div>
      </div>
    </div>
  );
}