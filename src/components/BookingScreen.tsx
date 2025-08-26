import { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageThemeToggle } from './LanguageThemeToggle';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Calendar } from './ui/calendar';
import { 
  ArrowLeft, 
  Clock, 
  Calendar as CalendarIcon,
  DollarSign,
  User
} from 'lucide-react';

interface BookingScreenProps {
  onNavigate: (screen: string) => void;
}

export function BookingScreen({ onNavigate }: BookingScreenProps) {
  const { theme } = useTheme();
  const { language, translations } = useLanguage();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedDuration, setSelectedDuration] = useState<string>('60');

  const timeSlots = [
    '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
  ];

  const durations = [
    { value: '30', label: '30 min', price: 12.5 },
    { value: '60', label: '1 hour', price: 25 },
    { value: '90', label: '1.5 hours', price: 37.5 },
    { value: '120', label: '2 hours', price: 50 }
  ];

  const selectedDurationData = durations.find(d => d.value === selectedDuration);
  const totalPrice = selectedDurationData?.price || 0;

  const handleBooking = () => {
    if (selectedDate && selectedTime && selectedDuration) {
      onNavigate('payment');
    }
  };

  const isBookingComplete = selectedDate && selectedTime && selectedDuration;

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-green-50'}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => onNavigate('tutor-profile')}
          className="rounded-full"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg">{translations.bookSession}</h1>
        <LanguageThemeToggle />
      </div>

      <div className="p-4 space-y-6">
        {/* Tutor Info */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-green-600 flex items-center justify-center">
                <User className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg">Ahmed Hassan</h3>
                <p className="text-sm text-muted-foreground">Mathematics & Physics</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Date Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarIcon className="h-5 w-5" />
              {translations.selectDate}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              disabled={(date) => date < new Date() || date.getDay() === 5 || date.getDay() === 6}
              className="rounded-md border"
            />
          </CardContent>
        </Card>

        {/* Time Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              {translations.selectTime}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-3">
              {timeSlots.map((time) => (
                <Button
                  key={time}
                  variant={selectedTime === time ? "default" : "outline"}
                  className={`h-12 rounded-xl ${
                    selectedTime === time 
                      ? 'bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700' 
                      : ''
                  }`}
                  onClick={() => setSelectedTime(time)}
                >
                  {time}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Duration Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              {translations.selectDuration}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {durations.map((duration) => (
                <Button
                  key={duration.value}
                  variant={selectedDuration === duration.value ? "default" : "outline"}
                  className={`h-16 rounded-xl flex flex-col ${
                    selectedDuration === duration.value 
                      ? 'bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700' 
                      : ''
                  }`}
                  onClick={() => setSelectedDuration(duration.value)}
                >
                  <span className="text-lg">{duration.label}</span>
                  <span className="text-sm opacity-80">${duration.price}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Summary */}
        {isBookingComplete && (
          <Card className="bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950 border-0">
            <CardHeader>
              <CardTitle className="text-lg">{translations.bookingSummary}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">{translations.date}</span>
                <span>{selectedDate?.toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{translations.time}</span>
                <span>{selectedTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{translations.duration}</span>
                <span>{selectedDurationData?.label}</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t">
                <span className="text-lg">{translations.total}</span>
                <span className="text-xl text-green-600">${totalPrice}</span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Continue Button */}
        <Button 
          onClick={handleBooking}
          disabled={!isBookingComplete}
          className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 disabled:opacity-50"
        >
          <DollarSign className="h-4 w-4 mr-2" />
          {translations.proceedToPayment}
        </Button>
      </div>
    </div>
  );
}