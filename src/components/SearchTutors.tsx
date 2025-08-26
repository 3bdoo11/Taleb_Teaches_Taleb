import { useState, useEffect, useCallback } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { LanguageThemeToggle } from './LanguageThemeToggle';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { Search, Star, ArrowLeft, Clock, DollarSign, Loader2, AlertCircle } from 'lucide-react';
import { fetchTutorsFromAPI } from '../utils/apiHelpers';
import { type Tutor } from '../utils/tutorData';

interface SearchTutorsProps {
  onNavigate: (screen: string) => void;
}

export function SearchTutors({ onNavigate }: SearchTutorsProps) {
  const { theme } = useTheme();
  const { language, translations } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [tutors, setTutors] = useState<Tutor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [usingFallback, setUsingFallback] = useState(false);

  const fetchTutors = useCallback(async () => {
    setLoading(true);
    setError(null);

    const result = await fetchTutorsFromAPI();
    setTutors(result.tutors);
    setUsingFallback(result.usingFallback);
    setError(result.error);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchTutors();
  }, [fetchTutors]);

  const filteredTutors = tutors.filter(tutor => 
    tutor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tutor.subjects.some(subject => subject.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleBookSession = (tutor: Tutor) => {
    localStorage.setItem('selectedTutor', JSON.stringify(tutor));
    onNavigate('schedule');
  };

  const handleRetry = () => {
    fetchTutors();
  };

  if (loading) {
    return (
      <div className={`min-h-screen ${theme === 'dark' ? 'dark bg-gray-900' : 'bg-gray-50'} flex items-center justify-center`}>
        <div className="flex items-center gap-2">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span>{translations.loading}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                onClick={() => onNavigate('dashboard')}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                {translations.back}
              </Button>
              <h1 className="text-lg">
                {language === 'ar' ? 'البحث عن مدرسين' : 'Find Tutors'}
              </h1>
            </div>
            <LanguageThemeToggle />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Server Status Banner */}
        {usingFallback && (
          <div className="mb-6">
            <Card className="border-yellow-200 bg-yellow-50 dark:bg-yellow-900/20 dark:border-yellow-800">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <AlertCircle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                  <div className="flex-1">
                    <p className="text-sm text-yellow-800 dark:text-yellow-200">
                      {error ? `${error} - ` : ''}
                      {language === 'ar' 
                        ? 'عرض مدرسين تجريبيين. ' 
                        : 'Showing demo tutors. '
                      }
                      <button 
                        onClick={handleRetry}
                        className="underline hover:no-underline ml-1"
                      >
                        {language === 'ar' ? 'حاول مرة أخرى' : 'Try again'}
                      </button>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={language === 'ar' ? 'ابحث عن مدرس أو مادة...' : 'Search for tutors or subjects...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          <Badge variant="default" className="whitespace-nowrap">
            {language === 'ar' ? 'جميع المواد' : 'All Subjects'}
          </Badge>
          <Badge variant="outline" className="whitespace-nowrap">
            {language === 'ar' ? 'الرياضيات' : 'Mathematics'}
          </Badge>
          <Badge variant="outline" className="whitespace-nowrap">
            {language === 'ar' ? 'الفيزياء' : 'Physics'}
          </Badge>
          <Badge variant="outline" className="whitespace-nowrap">
            {language === 'ar' ? 'البرمجة' : 'Programming'}
          </Badge>
          <Badge variant="outline" className="whitespace-nowrap">
            {language === 'ar' ? 'الإنجليزية' : 'English'}
          </Badge>
        </div>

        {/* Results Count */}
        <p className="text-sm text-muted-foreground mb-4">
          {language === 'ar' 
            ? `تم العثور على ${filteredTutors.length} مدرس`
            : `${filteredTutors.length} tutors found`
          }
        </p>

        {/* Tutors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTutors.map((tutor) => (
            <Card key={tutor.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={tutor.avatar} />
                    <AvatarFallback>{tutor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <h3 className="truncate">{tutor.name}</h3>
                    <p className="text-sm text-muted-foreground">{tutor.university}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm">{tutor.rating}</span>
                      <span className="text-sm text-muted-foreground">
                        {language === 'ar' ? '(25+ تقييم)' : '(25+ reviews)'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex flex-wrap gap-1">
                    {tutor.subjects.map((subject, index) => (
                      <Badge key={`${tutor.id}-subject-${index}`} variant="secondary" className="text-xs">
                        {subject}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>
                      {tutor.isAvailable 
                        ? (language === 'ar' ? 'متاح الآن' : 'Available now')
                        : (language === 'ar' ? 'مشغول' : 'Busy')
                      }
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <DollarSign className="h-4 w-4" />
                    <span>
                      ${tutor.hourlyRate}
                      {language === 'ar' ? '/ساعة' : '/hour'}
                    </span>
                  </div>
                </div>

                <Button 
                  className="w-full bg-blue-500 hover:bg-blue-600"
                  onClick={() => handleBookSession(tutor)}
                  disabled={!tutor.isAvailable}
                >
                  {tutor.isAvailable 
                    ? translations.bookSession 
                    : (language === 'ar' ? 'غير متاح حالياً' : 'Currently Unavailable')
                  }
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredTutors.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              {language === 'ar' 
                ? 'لم يتم العثور على مدرسين يطابقون بحثك.'
                : 'No tutors found matching your search.'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
}