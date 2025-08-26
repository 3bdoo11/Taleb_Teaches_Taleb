import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { LanguageThemeToggle } from './LanguageThemeToggle';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { useUser } from '../contexts/UserContext';
import { ArrowLeft, Calendar, Clock, Star, DollarSign, Loader2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { bookSession } from '../utils/apiHelpers';
import { getAvailableDates, getTomorrowDate, timeSlots } from '../utils/dateHelpers';
import { type Tutor } from '../utils/tutorData';

interface ScheduleSessionProps {
  onNavigate: (screen: string) => void;
}

export function ScheduleSession({ onNavigate }: ScheduleSessionProps) {
  const { theme } = useTheme();
  const { language, translations } = useLanguage();
  const { user } = useUser();
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [tutor, setTutor] = useState<Tutor | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedTutor = localStorage.getItem('selectedTutor');
    if (savedTutor) {
      try {
        const tutorData = JSON.parse(savedTutor);
        setTutor(tutorData);
        if (tutorData.subjects.length === 1) {
          setSelectedSubject(tutorData.subjects[0]);
        }
      } catch (error) {
        console.error('Error parsing tutor data:', error);
        toast.error(language === 'ar' ? 'خطأ في تحميل معلومات المدرس' : 'Error loading tutor information');
      }
    }

    // Set default date to tomorrow
    setSelectedDate(getTomorrowDate());
  }, [language]);

  const availableDates = getAvailableDates();

  const handleConfirmBooking = async () => {
    if (!selectedTime || !selectedSubject || !tutor) return;

    // Check if user is logged in
    if (!user) {
      toast.error(language === 'ar' ? 'يرجى تسجيل الدخول أولاً' : 'Please log in first');
      onNavigate('login');
      return;
    }

    setLoading(true);

    try {
      const scheduledAt = new Date(`${selectedDate}T${selectedTime}:00`);
      
      const data = await bookSession({
        tutorId: tutor.id,
        subject: selectedSubject,
        scheduledAt: scheduledAt.toISOString(),
        duration: 60, // 1 hour
        price: tutor.hourlyRate,
      });

      localStorage.setItem('currentSession', JSON.stringify(data.session));
      toast.success(language === 'ar' ? 'تم حجز الجلسة بنجاح!' : 'Session booked successfully!');
      onNavigate('payment');
    } catch (error) {
      console.error('Booking error:', error);
      if (error instanceof Error && error.message.includes('log in')) {
        toast.error(language === 'ar' ? 'يرجى تسجيل الدخول لحجز جلسة' : 'Please log in to book a session');
        onNavigate('login');
      } else {
        toast.error(error instanceof Error ? error.message : (language === 'ar' ? 'فشل في حجز الجلسة' : 'Failed to book session'));
      }
    } finally {
      setLoading(false);
    }
  };

  if (!tutor) {
    return (
      <div className={`min-h-screen ${theme === 'dark' ? 'dark bg-gray-900' : 'bg-gray-50'} flex items-center justify-center`}>
        <div className="text-center">
          <p className="text-muted-foreground mb-4">
            {language === 'ar' ? 'لم يتم اختيار مدرس' : 'No tutor selected'}
          </p>
          <Button onClick={() => onNavigate('search')}>
            {language === 'ar' ? 'البحث عن مدرس' : 'Find a Tutor'}
          </Button>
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
                onClick={() => onNavigate('search')}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                {translations.back}
              </Button>
              <h1 className="text-lg">
                {language === 'ar' ? 'جدولة الجلسة' : 'Schedule Session'}
              </h1>
            </div>
            <LanguageThemeToggle />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Tutor Info */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={tutor.avatar} />
                <AvatarFallback>{tutor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="text-lg">{tutor.name}</h3>
                <p className="text-sm text-muted-foreground">{tutor.university}</p>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm">{tutor.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4" />
                    <span>
                      ${tutor.hourlyRate}
                      {language === 'ar' ? '/ساعة' : '/hour'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subject Selection */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>
              {language === 'ar' ? 'اختر المادة' : 'Select Subject'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {tutor.subjects.map((subject) => (
                <Button
                  key={`${tutor.id}-subject-${subject}`}
                  variant={selectedSubject === subject ? "default" : "outline"}
                  onClick={() => setSelectedSubject(subject)}
                  className="justify-start"
                >
                  {subject}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Date Selection */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              {language === 'ar' ? 'اختر التاريخ' : 'Select Date'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 md:grid-cols-7 gap-2">
              {availableDates.map((date) => (
                <Button
                  key={`date-${date.date}`}
                  variant={selectedDate === date.date ? "default" : "outline"}
                  className="flex flex-col p-3 h-auto"
                  onClick={() => setSelectedDate(date.date)}
                >
                  <span className="text-xs">{date.day}</span>
                  <span className="text-lg">{date.dayNum}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Time Selection */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              {language === 'ar' ? 'اختر الوقت' : 'Select Time'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {timeSlots.map((time) => (
                <Button
                  key={`time-${time}`}
                  variant={selectedTime === time ? "default" : "outline"}
                  onClick={() => setSelectedTime(time)}
                >
                  {time}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Session Summary */}
        {selectedTime && selectedSubject && (
          <Card className="mb-6">
            <CardContent className="p-6">
              <h3 className="mb-4">
                {language === 'ar' ? 'ملخص الجلسة' : 'Session Summary'}
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>{language === 'ar' ? 'المدرس:' : 'Tutor:'}</span>
                  <span>{tutor.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'ar' ? 'المادة:' : 'Subject:'}</span>
                  <span>{selectedSubject}</span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'ar' ? 'التاريخ:' : 'Date:'}</span>
                  <span>{new Date(selectedDate).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'ar' ? 'الوقت:' : 'Time:'}</span>
                  <span>{selectedTime}</span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'ar' ? 'المدة:' : 'Duration:'}</span>
                  <span>{language === 'ar' ? 'ساعة واحدة' : '1 hour'}</span>
                </div>
                <div className="border-t pt-2 flex justify-between">
                  <span>{language === 'ar' ? 'الإجمالي:' : 'Total:'}</span>
                  <span>${tutor.hourlyRate}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Confirm Button */}
        <Button 
          className="w-full bg-green-500 hover:bg-green-600 py-3"
          disabled={!selectedTime || !selectedSubject || loading}
          onClick={handleConfirmBooking}
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {language === 'ar' ? 'جاري حجز الجلسة...' : 'Booking session...'}
            </>
          ) : (
            language === 'ar' ? 'تأكيد الحجز' : 'Confirm Booking'
          )}
        </Button>
      </div>
    </div>
  );
}