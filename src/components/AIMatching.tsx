import { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useUser, UserProfile, Subject } from '../contexts/UserContext';
import { LanguageThemeToggle } from './LanguageThemeToggle';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  ArrowLeft, 
  Brain, 
  Users, 
  Star, 
  Clock, 
  MessageCircle,
  Calendar,
  RefreshCw,
  TrendingUp,
  Award
} from 'lucide-react';

interface MatchedTutor {
  id: string;
  name: string;
  avatar?: string;
  rating: number;
  totalSessions: number;
  subjects: Subject[];
  matchScore: number;
  availability: string;
  pricePerHour: number;
  responseTime: string;
  specialties: string[];
  bio: string;
  isOnline: boolean;
}

interface AIMatchingProps {
  onNavigate: (screen: string) => void;
}

export function AIMatching({ onNavigate }: AIMatchingProps) {
  const { theme } = useTheme();
  const { language, translations } = useLanguage();
  const { user } = useUser();
  const [isLoading, setIsLoading] = useState(true);
  const [matches, setMatches] = useState<MatchedTutor[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);

  // Mock AI matching algorithm
  const generateMatches = async (subject?: Subject) => {
    setIsLoading(true);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockMatches: MatchedTutor[] = [
      {
        id: '1',
        name: 'Sarah Ahmed',
        avatar: '',
        rating: 4.9,
        totalSessions: 156,
        subjects: [{ id: '1', name: 'Mathematics', nameAr: 'الرياضيات', category: 'Science', icon: '🧮' }],
        matchScore: 95,
        availability: 'Available now',
        pricePerHour: 25,
        responseTime: '< 15 min',
        specialties: ['Calculus', 'Algebra', 'Geometry'],
        bio: 'Math enthusiast with 3 years of tutoring experience. Specializes in making complex concepts simple.',
        isOnline: true
      },
      {
        id: '2',
        name: 'Mohamed Ali',
        avatar: '',
        rating: 4.8,
        totalSessions: 89,
        subjects: [{ id: '1', name: 'Mathematics', nameAr: 'الرياضيات', category: 'Science', icon: '🧮' }],
        matchScore: 88,
        availability: 'Available in 2 hours',
        pricePerHour: 20,
        responseTime: '< 30 min',
        specialties: ['Statistics', 'Probability', 'Trigonometry'],
        bio: 'Engineering student passionate about helping others excel in mathematics.',
        isOnline: false
      },
      {
        id: '3',
        name: 'Layla Hassan',
        avatar: '',
        rating: 4.9,
        totalSessions: 234,
        subjects: [{ id: '1', name: 'Mathematics', nameAr: 'الرياضيات', category: 'Science', icon: '🧮' }],
        matchScore: 92,
        availability: 'Available tomorrow',
        pricePerHour: 30,
        responseTime: '< 10 min',
        specialties: ['Advanced Math', 'SAT Prep', 'Competition Math'],
        bio: 'Award-winning tutor with proven track record of improving student grades by 2+ letter grades.',
        isOnline: true
      }
    ];

    setMatches(mockMatches);
    setIsLoading(false);
  };

  useEffect(() => {
    if (user?.learningSubjects.length) {
      setSelectedSubject(user.learningSubjects[0]);
      generateMatches(user.learningSubjects[0]);
    } else {
      generateMatches();
    }
  }, [user]);

  const refreshMatches = () => {
    generateMatches(selectedSubject || undefined);
  };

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
        <h1 className="text-lg">{language === 'ar' ? 'المطابقة الذكية' : 'AI Matching'}</h1>
        <LanguageThemeToggle />
      </div>

      <div className="p-4 space-y-6">
        {/* AI Matching Header */}
        <Card className="bg-gradient-to-r from-purple-600 to-blue-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <Brain className="h-8 w-8" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl mb-2">
                  {language === 'ar' ? 'مطابقة ذكية مدعومة بالذكاء الاصطناعي' : 'AI-Powered Smart Matching'}
                </h2>
                <p className="text-white/80">
                  {language === 'ar' 
                    ? 'نحن نحلل أسلوب تعلمك ونجد أفضل المدرسين المتوافقين معك'
                    : 'We analyze your learning style and find the best compatible tutors for you'
                  }
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subject Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              {language === 'ar' ? 'ابحث عن مدرس في' : 'Find a tutor for'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {user?.learningSubjects.map(subject => (
                <Button
                  key={subject.id}
                  variant={selectedSubject?.id === subject.id ? "default" : "outline"}
                  onClick={() => {
                    setSelectedSubject(subject);
                    generateMatches(subject);
                  }}
                  className="flex items-center gap-2"
                >
                  <span>{subject.icon}</span>
                  {language === 'ar' ? subject.nameAr : subject.name}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Loading State */}
        {isLoading && (
          <Card>
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <RefreshCw className="h-8 w-8 text-white animate-spin" />
              </div>
              <h3 className="text-lg mb-2">
                {language === 'ar' ? 'جاري البحث عن أفضل المطابقات...' : 'Finding your best matches...'}
              </h3>
              <p className="text-muted-foreground mb-4">
                {language === 'ar' 
                  ? 'الذكاء الاصطناعي يحلل ملفك الشخصي ومتطلباتك'
                  : 'AI is analyzing your profile and requirements'
                }
              </p>
              <Progress value={85} className="w-64 mx-auto" />
            </CardContent>
          </Card>
        )}

        {/* Matches */}
        {!isLoading && matches.length > 0 && (
          <>
            <div className="flex items-center justify-between">
              <h2 className="text-xl">
                {language === 'ar' ? `${matches.length} مطابقات ذكية` : `${matches.length} Smart Matches`}
              </h2>
              <Button variant="outline" size="sm" onClick={refreshMatches}>
                <RefreshCw className="h-4 w-4 mr-2" />
                {language === 'ar' ? 'تحديث' : 'Refresh'}
              </Button>
            </div>

            <div className="space-y-4">
              {matches.map((match) => (
                <Card key={match.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="relative">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src={match.avatar} />
                          <AvatarFallback className="bg-gradient-to-r from-blue-600 to-green-600 text-white text-lg">
                            {match.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        {match.isOnline && (
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white" />
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-lg mb-1">{match.name}</h3>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                <span>{match.rating}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Users className="h-4 w-4" />
                                <span>{match.totalSessions} sessions</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                <span>{match.responseTime}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <Badge 
                              className={`mb-2 ${
                                match.matchScore >= 90 ? 'bg-green-100 text-green-700' :
                                match.matchScore >= 80 ? 'bg-blue-100 text-blue-700' :
                                'bg-yellow-100 text-yellow-700'
                              }`}
                            >
                              <Award className="h-3 w-3 mr-1" />
                              {match.matchScore}% {language === 'ar' ? 'تطابق' : 'match'}
                            </Badge>
                            <div className="text-lg">${match.pricePerHour}/hr</div>
                            <div className="text-sm text-muted-foreground">{match.availability}</div>
                          </div>
                        </div>
                        
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {match.bio}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex flex-wrap gap-1">
                            {match.specialties.slice(0, 3).map((specialty, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {specialty}
                              </Badge>
                            ))}
                          </div>
                          
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <MessageCircle className="h-4 w-4 mr-1" />
                              {language === 'ar' ? 'رسالة' : 'Message'}
                            </Button>
                            <Button size="sm" className="bg-gradient-to-r from-blue-600 to-green-600">
                              <Calendar className="h-4 w-4 mr-1" />
                              {language === 'ar' ? 'حجز' : 'Book'}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}

        {/* No Matches */}
        {!isLoading && matches.length === 0 && (
          <Card>
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg mb-2">
                {language === 'ar' ? 'لا توجد مطابقات حالياً' : 'No matches found'}
              </h3>
              <p className="text-muted-foreground mb-4">
                {language === 'ar' 
                  ? 'سنبحث عن مدرسين جدد قريباً'
                  : 'We\'ll find new tutors for you soon'
                }
              </p>
              <Button onClick={refreshMatches} variant="outline">
                <RefreshCw className="h-4 w-4 mr-2" />
                {language === 'ar' ? 'حاول مرة أخرى' : 'Try Again'}
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}