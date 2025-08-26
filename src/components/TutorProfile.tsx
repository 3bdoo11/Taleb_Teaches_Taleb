import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageThemeToggle } from './LanguageThemeToggle';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  ArrowLeft, 
  Star, 
  Clock, 
  DollarSign, 
  MessageCircle, 
  Calendar,
  GraduationCap,
  MapPin,
  Languages,
  Award,
  Users,
  BookOpen
} from 'lucide-react';

interface TutorProfileProps {
  onNavigate: (screen: string) => void;
}

export function TutorProfile({ onNavigate }: TutorProfileProps) {
  const { theme } = useTheme();
  const { language, translations } = useLanguage();

  const tutor = {
    id: '1',
    name: 'Ahmed Hassan',
    avatar: '',
    rating: 4.9,
    reviewCount: 127,
    hourlyRate: 25,
    subjects: ['Mathematics', 'Physics', 'Chemistry'],
    languages: ['Arabic', 'English'],
    experience: '5 years',
    location: 'Cairo, Egypt',
    totalStudents: 200,
    responseTime: '< 1 hour',
    bio: 'Experienced mathematics and physics tutor with a passion for helping students achieve their academic goals. I specialize in making complex concepts easy to understand.',
    education: 'MSc in Mathematics - Cairo University',
    achievements: [
      'Top-rated tutor for 3 consecutive years',
      'Helped 95% of students improve their grades',
      'Specialized in SAT Math preparation'
    ],
    availability: 'Available today',
    reviews: [
      {
        id: '1',
        student: 'Sara Mohamed',
        rating: 5,
        comment: 'Excellent tutor! Very patient and explains concepts clearly.',
        date: '2 days ago'
      },
      {
        id: '2',
        student: 'Omar Ali',
        rating: 5,
        comment: 'Ahmed helped me improve my math grades significantly. Highly recommended!',
        date: '1 week ago'
      }
    ]
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-green-50'}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => onNavigate('search')}
          className="rounded-full"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg">{translations.tutorProfile}</h1>
        <LanguageThemeToggle />
      </div>

      <div className="p-4 space-y-6">
        {/* Profile Header */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={tutor.avatar} />
                <AvatarFallback className="text-xl bg-gradient-to-r from-blue-600 to-green-600 text-white">
                  {tutor.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1 space-y-2">
                <div>
                  <h2 className="text-xl mb-1">{tutor.name}</h2>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-lg">{tutor.rating}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      ({tutor.reviewCount} {translations.reviews})
                    </span>
                  </div>
                  <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                    {tutor.availability}
                  </Badge>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-2xl mb-1">${tutor.hourlyRate}</div>
                <div className="text-sm text-muted-foreground">{translations.perHour}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card className="text-center p-4">
            <CardContent className="p-0">
              <Users className="h-6 w-6 mx-auto mb-2 text-blue-600" />
              <div className="text-lg mb-1">{tutor.totalStudents}</div>
              <div className="text-sm text-muted-foreground">{translations.students}</div>
            </CardContent>
          </Card>
          
          <Card className="text-center p-4">
            <CardContent className="p-0">
              <Clock className="h-6 w-6 mx-auto mb-2 text-green-600" />
              <div className="text-lg mb-1">{tutor.responseTime}</div>
              <div className="text-sm text-muted-foreground">{translations.responseTime}</div>
            </CardContent>
          </Card>
          
          <Card className="text-center p-4">
            <CardContent className="p-0">
              <GraduationCap className="h-6 w-6 mx-auto mb-2 text-purple-600" />
              <div className="text-lg mb-1">{tutor.experience}</div>
              <div className="text-sm text-muted-foreground">{translations.experience}</div>
            </CardContent>
          </Card>
        </div>

        {/* About */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              {translations.about}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">{tutor.bio}</p>
            
            <Separator />
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <GraduationCap className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{tutor.education}</span>
              </div>
              
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{tutor.location}</span>
              </div>
              
              <div className="flex items-center gap-3">
                <Languages className="h-4 w-4 text-muted-foreground" />
                <div className="flex gap-1">
                  {tutor.languages.map((lang, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {lang}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subjects */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              {translations.subjects}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {tutor.subjects.map((subject, index) => (
                <Badge key={index} className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                  {subject}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              {translations.achievements}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {tutor.achievements.map((achievement, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-sm">{achievement}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Reviews */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5" />
              {translations.reviews}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {tutor.reviews.map((review) => (
              <div key={review.id} className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${
                          i < review.rating 
                            ? 'fill-yellow-400 text-yellow-400' 
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm">{review.student}</span>
                  <span className="text-xs text-muted-foreground">• {review.date}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  "{review.comment}"
                </p>
                {review.id !== tutor.reviews[tutor.reviews.length - 1].id && <Separator />}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4 pb-6">
          <Button 
            variant="outline" 
            className="h-12 rounded-xl"
            onClick={() => console.log('Send message')}
          >
            <MessageCircle className="h-4 w-4 mr-2" />
            {translations.message}
          </Button>
          
          <Button 
            className="h-12 rounded-xl bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
            onClick={() => onNavigate('booking')}
          >
            <Calendar className="h-4 w-4 mr-2" />
            {translations.bookSession}
          </Button>
        </div>
      </div>
    </div>
  );
}