import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useUser } from '../contexts/UserContext';
import { LanguageThemeToggle } from './LanguageThemeToggle';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  Bot, 
  Users, 
  Calendar, 
  Wallet, 
  User, 
  MessageCircle,
  Clock,
  Star,
  TrendingUp,
  Settings,
  Trophy,
  Brain,
  Sparkles,
  GraduationCap,
  BarChart3,
  Shield,
  BookOpen
} from 'lucide-react';

interface DashboardProps {
  onNavigate: (screen: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const { theme } = useTheme();
  const { language, translations } = useLanguage();
  const { user, logout } = useUser();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <p className="mb-4">Please login to access the dashboard</p>
          <Button onClick={() => onNavigate('login')}>Login</Button>
        </Card>
      </div>
    );
  }

  const menuItems = [
    {
      id: 'ai-chat',
      title: translations.aiTutor,
      description: language === 'ar' ? 'احصل على مساعدة فورية في أي مادة' : 'Get instant help with any subject',
      icon: Bot,
      gradient: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50 dark:bg-purple-950/20'
    },
    {
      id: 'ai-matching',
      title: language === 'ar' ? 'المطابقة الذكية' : 'Smart Matching',
      description: language === 'ar' ? 'اعثر على أفضل المدرسين المتوافقين معك' : 'Find the best compatible tutors for you',
      icon: Brain,
      gradient: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50 dark:bg-blue-950/20'
    },
    {
      id: 'search',
      title: language === 'ar' ? 'البحث عن مدرس' : 'Find Tutors',
      description: language === 'ar' ? 'تصفح واختر من مئات المدرسين' : 'Browse and choose from hundreds of tutors',
      icon: Users,
      gradient: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50 dark:bg-green-950/20'
    },
    {
      id: 'schedule',
      title: translations.mySessions,
      description: language === 'ar' ? 'إدارة جلساتك القادمة والسابقة' : 'Manage your upcoming and past sessions',
      icon: Calendar,
      gradient: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50 dark:bg-orange-950/20'
    }
  ];

  const quickActions = [
    {
      id: 'wallet',
      title: translations.wallet,
      icon: Wallet,
      color: 'text-green-600'
    },
    {
      id: 'gamification',
      title: language === 'ar' ? 'الإنجازات' : 'Achievements',
      icon: Trophy,
      color: 'text-yellow-600'
    }
  ];

  // Add admin dashboard for parents and teachers
  if (user.role === 'parent' || user.role === 'teacher') {
    quickActions.push({
      id: 'admin-dashboard',
      title: language === 'ar' ? 'لوحة المراقبة' : 'Monitor',
      icon: BarChart3,
      color: 'text-purple-600'
    });
  }

  const currentLevel = Math.floor(user.points / 1000) + 1;
  const levelProgress = (user.points % 1000) / 10;
  const nextLevelPoints = Math.ceil(user.points / 1000) * 1000;

  const recentActivities = [
    {
      type: 'session',
      title: language === 'ar' ? 'جلسة رياضيات مع سارة أحمد' : 'Math Session with Sarah Ahmed',
      time: language === 'ar' ? 'منذ ساعتين' : '2 hours ago',
      icon: MessageCircle
    },
    {
      type: 'achievement',
      title: language === 'ar' ? 'حصلت على شارة جديدة!' : 'Earned new badge!',
      time: language === 'ar' ? 'منذ 5 ساعات' : '5 hours ago',
      icon: Trophy
    },
    {
      type: 'points',
      title: language === 'ar' ? 'حصلت على 50 نقطة' : 'Earned 50 points',
      time: language === 'ar' ? 'منذ يوم' : '1 day ago',
      icon: Star
    }
  ];

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-green-50'}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b">
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12">
            <AvatarImage src={user.avatar} />
            <AvatarFallback className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
              {user.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-lg">
              {language === 'ar' ? `أهلاً، ${user.name}!` : `Welcome, ${user.name}!`}
            </h1>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                {user.role === 'student' ? (language === 'ar' ? 'طالب' : 'Student') :
                 user.role === 'parent' ? (language === 'ar' ? 'ولي أمر' : 'Parent') :
                 user.role === 'teacher' ? (language === 'ar' ? 'معلم' : 'Teacher') : user.role}
              </Badge>
              {user.isVerified && (
                <Badge variant="secondary" className="text-xs bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                  <Shield className="h-3 w-3 mr-1" />
                  {language === 'ar' ? 'موثق' : 'Verified'}
                </Badge>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => onNavigate('profile-setup')}>
            <Settings className="h-5 w-5" />
          </Button>
          <LanguageThemeToggle />
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-6">
        {/* Level Progress */}
        <Card className="bg-gradient-to-r from-purple-600 to-blue-600 text-white border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Sparkles className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg mb-1">
                    {language === 'ar' ? `المستوى ${currentLevel}` : `Level ${currentLevel}`}
                  </h3>
                  <p className="text-white/80 text-sm">
                    {user.points} {language === 'ar' ? 'نقطة' : 'points'}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white/80 text-sm">
                  {language === 'ar' ? 'للمستوى التالي' : 'To next level'}
                </p>
                <p className="text-lg">
                  {nextLevelPoints - user.points} {language === 'ar' ? 'نقطة' : 'points'}
                </p>
              </div>
            </div>
            <Progress value={levelProgress} className="mt-3 h-2 bg-white/20" />
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card className="text-center p-4">
            <CardContent className="p-0">
              <BookOpen className="h-6 w-6 mx-auto mb-2 text-blue-600" />
              <div className="text-2xl mb-1">{user.totalSessions}</div>
              <div className="text-sm text-muted-foreground">{translations.totalSessions}</div>
            </CardContent>
          </Card>
          <Card className="text-center p-4">
            <CardContent className="p-0">
              <Star className="h-6 w-6 mx-auto mb-2 text-yellow-500" />
              <div className="text-2xl mb-1">{user.averageRating}</div>
              <div className="text-sm text-muted-foreground">{translations.avgRating}</div>
            </CardContent>
          </Card>
          <Card className="text-center p-4">
            <CardContent className="p-0">
              <Trophy className="h-6 w-6 mx-auto mb-2 text-purple-600" />
              <div className="text-2xl mb-1">{user.badges.length}</div>
              <div className="text-sm text-muted-foreground">{language === 'ar' ? 'الشارات' : 'Badges'}</div>
            </CardContent>
          </Card>
        </div>

        {/* Subject Overview */}
        <Card>
          <CardContent className="p-4">
            <h3 className="text-lg mb-4 flex items-center gap-2">
              <GraduationCap className="h-5 w-5" />
              {language === 'ar' ? 'المواد' : 'Your Subjects'}
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="text-sm text-muted-foreground mb-2">
                  {language === 'ar' ? 'أدرس' : 'Teaching'}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {user.teachingSubjects.map(subject => (
                    <Badge key={subject.id} className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                      {subject.icon} {language === 'ar' ? subject.nameAr : subject.name}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm text-muted-foreground mb-2">
                  {language === 'ar' ? 'أتعلم' : 'Learning'}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {user.learningSubjects.map(subject => (
                    <Badge key={subject.id} variant="outline">
                      {subject.icon} {language === 'ar' ? subject.nameAr : subject.name}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Actions */}
        <div className="space-y-4">
          <h2 className="text-xl">{language === 'ar' ? 'ماذا تريد أن تفعل؟' : 'What would you like to do?'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <Card 
                  key={item.id}
                  className="overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 border-0"
                  onClick={() => onNavigate(item.id)}
                >
                  <CardContent className="p-0">
                    <div className={`${item.bgColor} p-6 relative overflow-hidden`}>
                      <div className="relative z-10 space-y-3">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${item.gradient} flex items-center justify-center`}>
                          <IconComponent className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg mb-1">{item.title}</h3>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                      </div>
                      <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-white/10 dark:bg-black/10" />
                      <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-white/5 dark:bg-black/5" />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action) => {
            const IconComponent = action.icon;
            return (
              <Card 
                key={action.id}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => onNavigate(action.id)}
              >
                <CardContent className="p-4 text-center">
                  <IconComponent className={`h-8 w-8 mx-auto mb-2 ${action.color}`} />
                  <p className="text-sm">{action.title}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recent Activity */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg">{language === 'ar' ? 'النشاط الأخير' : 'Recent Activity'}</h3>
              <Button variant="ghost" size="sm" onClick={logout}>
                {language === 'ar' ? 'تسجيل خروج' : 'Logout'}
              </Button>
            </div>
            <div className="space-y-3">
              {recentActivities.map((activity, index) => {
                const IconComponent = activity.icon;
                return (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                      <IconComponent className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm">{activity.title}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}