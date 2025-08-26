import { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useUser, AVAILABLE_BADGES, Badge } from '../contexts/UserContext';
import { LanguageThemeToggle } from './LanguageThemeToggle';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge as UIBadge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ArrowLeft, 
  Trophy, 
  Star, 
  Award, 
  Target, 
  TrendingUp,
  Gift,
  Crown,
  Zap,
  Users,
  BookOpen,
  Clock,
  Calendar
} from 'lucide-react';

interface Achievement {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  points: number;
  icon: string;
  category: 'learning' | 'teaching' | 'social' | 'streak';
  progress: number;
  maxProgress: number;
  completed: boolean;
  completedAt?: string;
}

interface Reward {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  pointsCost: number;
  icon: string;
  type: 'discount' | 'feature' | 'cosmetic';
  available: boolean;
}

interface GamificationHubProps {
  onNavigate: (screen: string) => void;
}

export function GamificationHub({ onNavigate }: GamificationHubProps) {
  const { theme } = useTheme();
  const { language } = useLanguage();
  const { user, awardPoints, awardBadge } = useUser();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Mock achievements data
  const achievements: Achievement[] = [
    {
      id: '1',
      name: 'First Steps',
      nameAr: 'الخطوات الأولى',
      description: 'Complete your first tutoring session',
      descriptionAr: 'أكمل أول جلسة تدريس',
      points: 50,
      icon: '🎯',
      category: 'learning',
      progress: 1,
      maxProgress: 1,
      completed: true,
      completedAt: '2024-01-15'
    },
    {
      id: '2',
      name: 'Study Streak',
      nameAr: 'سلسلة الدراسة',
      description: 'Study for 7 consecutive days',
      descriptionAr: 'ادرس لمدة 7 أيام متتالية',
      points: 100,
      icon: '🔥',
      category: 'streak',
      progress: 5,
      maxProgress: 7,
      completed: false
    },
    {
      id: '3',
      name: 'Knowledge Sharer',
      nameAr: 'مشارك المعرفة',
      description: 'Teach 10 different students',
      descriptionAr: 'علم 10 طلاب مختلفين',
      points: 200,
      icon: '👥',
      category: 'teaching',
      progress: 7,
      maxProgress: 10,
      completed: false
    },
    {
      id: '4',
      name: 'Social Butterfly',
      nameAr: 'الاجتماعي',
      description: 'Make 5 new connections',
      descriptionAr: 'كون 5 صداقات جديدة',
      points: 75,
      icon: '🦋',
      category: 'social',
      progress: 3,
      maxProgress: 5,
      completed: false
    }
  ];

  // Mock rewards data
  const rewards: Reward[] = [
    {
      id: '1',
      name: '50% Session Discount',
      nameAr: 'خصم 50% على الجلسة',
      description: 'Get 50% off your next tutoring session',
      descriptionAr: 'احصل على خصم 50% على جلسة التدريس التالية',
      pointsCost: 500,
      icon: '💰',
      type: 'discount',
      available: true
    },
    {
      id: '2',
      name: 'Priority Booking',
      nameAr: 'حجز أولوية',
      description: 'Get priority access to popular tutors for 1 month',
      descriptionAr: 'احصل على وصول أولوية للمدرسين المشهورين لمدة شهر',
      pointsCost: 800,
      icon: '⭐',
      type: 'feature',
      available: true
    },
    {
      id: '3',
      name: 'Golden Profile Badge',
      nameAr: 'شارة الملف الذهبي',
      description: 'Display a golden badge on your profile',
      descriptionAr: 'أظهر شارة ذهبية في ملفك الشخصي',
      pointsCost: 300,
      icon: '🏆',
      type: 'cosmetic',
      available: true
    },
    {
      id: '4',
      name: 'Free Session',
      nameAr: 'جلسة مجانية',
      description: 'Get one completely free tutoring session',
      descriptionAr: 'احصل على جلسة تدريس مجانية',
      pointsCost: 1000,
      icon: '🎁',
      type: 'discount',
      available: user ? user.points >= 1000 : false
    }
  ];

  const categoryIcons = {
    all: Trophy,
    learning: BookOpen,
    teaching: Users,
    social: Star,
    streak: Zap
  };

  const filteredAchievements = selectedCategory === 'all' 
    ? achievements 
    : achievements.filter(a => a.category === selectedCategory);

  const nextLevelPoints = Math.ceil((user?.points || 0) / 1000) * 1000;
  const levelProgress = user?.points ? (user.points % 1000) / 10 : 0;
  const currentLevel = user?.points ? Math.floor(user.points / 1000) + 1 : 1;

  const handleClaimReward = (reward: Reward) => {
    if (user && user.points >= reward.pointsCost) {
      // Deduct points and grant reward
      awardPoints(-reward.pointsCost, `Claimed reward: ${reward.name}`);
      console.log(`Claimed reward: ${reward.name}`);
    }
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark bg-gray-900' : 'bg-gradient-to-br from-purple-50 to-pink-50'}`}>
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
        <h1 className="text-lg">{language === 'ar' ? 'مركز الإنجازات' : 'Achievement Hub'}</h1>
        <LanguageThemeToggle />
      </div>

      <div className="p-4 space-y-6">
        {/* Level Progress */}
        <Card className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <Crown className="h-8 w-8" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h2 className="text-xl">
                    {language === 'ar' ? `المستوى ${currentLevel}` : `Level ${currentLevel}`}
                  </h2>
                  <UIBadge variant="secondary" className="bg-white/20 text-white">
                    {user?.points || 0} {language === 'ar' ? 'نقطة' : 'points'}
                  </UIBadge>
                </div>
                <Progress value={levelProgress} className="h-3 bg-white/20" />
                <p className="text-white/80 text-sm mt-2">
                  {language === 'ar' 
                    ? `${nextLevelPoints - (user?.points || 0)} نقطة للمستوى التالي`
                    : `${nextLevelPoints - (user?.points || 0)} points to next level`
                  }
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Trophy className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
              <div className="text-2xl mb-1">{user?.badges.length || 0}</div>
              <div className="text-sm text-muted-foreground">
                {language === 'ar' ? 'الشارات' : 'Badges'}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Target className="h-8 w-8 mx-auto mb-2 text-blue-500" />
              <div className="text-2xl mb-1">
                {achievements.filter(a => a.completed).length}/{achievements.length}
              </div>
              <div className="text-sm text-muted-foreground">
                {language === 'ar' ? 'الإنجازات' : 'Achievements'}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <TrendingUp className="h-8 w-8 mx-auto mb-2 text-green-500" />
              <div className="text-2xl mb-1">7</div>
              <div className="text-sm text-muted-foreground">
                {language === 'ar' ? 'سلسلة أيام' : 'Day Streak'}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Star className="h-8 w-8 mx-auto mb-2 text-purple-500" />
              <div className="text-2xl mb-1">{currentLevel}</div>
              <div className="text-sm text-muted-foreground">
                {language === 'ar' ? 'المستوى' : 'Level'}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="achievements" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="achievements">
              {language === 'ar' ? 'الإنجازات' : 'Achievements'}
            </TabsTrigger>
            <TabsTrigger value="badges">
              {language === 'ar' ? 'الشارات' : 'Badges'}
            </TabsTrigger>
            <TabsTrigger value="rewards">
              {language === 'ar' ? 'المكافآت' : 'Rewards'}
            </TabsTrigger>
          </TabsList>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-6">
            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {Object.entries(categoryIcons).map(([key, Icon]) => (
                <Button
                  key={key}
                  variant={selectedCategory === key ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(key)}
                  className="flex items-center gap-2 whitespace-nowrap"
                >
                  <Icon className="h-4 w-4" />
                  {key === 'all' ? (language === 'ar' ? 'الكل' : 'All') :
                   key === 'learning' ? (language === 'ar' ? 'التعلم' : 'Learning') :
                   key === 'teaching' ? (language === 'ar' ? 'التدريس' : 'Teaching') :
                   key === 'social' ? (language === 'ar' ? 'اجتماعي' : 'Social') :
                   key === 'streak' ? (language === 'ar' ? 'السلسلة' : 'Streak') : key}
                </Button>
              ))}
            </div>

            {/* Achievements List */}
            <div className="grid gap-4">
              {filteredAchievements.map(achievement => (
                <Card 
                  key={achievement.id} 
                  className={`${achievement.completed ? 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800' : ''}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${
                        achievement.completed ? 'bg-green-100 dark:bg-green-900' : 'bg-gray-100 dark:bg-gray-800'
                      }`}>
                        {achievement.icon}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg">
                            {language === 'ar' ? achievement.nameAr : achievement.name}
                          </h3>
                          {achievement.completed && (
                            <UIBadge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                              <Award className="h-3 w-3 mr-1" />
                              {language === 'ar' ? 'مكتمل' : 'Completed'}
                            </UIBadge>
                          )}
                        </div>
                        <p className="text-muted-foreground text-sm mb-2">
                          {language === 'ar' ? achievement.descriptionAr : achievement.description}
                        </p>
                        
                        {!achievement.completed && (
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span>{achievement.progress}/{achievement.maxProgress}</span>
                              <span>{Math.round((achievement.progress / achievement.maxProgress) * 100)}%</span>
                            </div>
                            <Progress value={(achievement.progress / achievement.maxProgress) * 100} className="h-2" />
                          </div>
                        )}
                      </div>
                      
                      <div className="text-center">
                        <div className="text-lg text-yellow-600 mb-1">+{achievement.points}</div>
                        <div className="text-xs text-muted-foreground">
                          {language === 'ar' ? 'نقطة' : 'points'}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Badges Tab */}
          <TabsContent value="badges" className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {AVAILABLE_BADGES.map(badge => {
                const earned = user?.badges.find(b => b.id === badge.id);
                return (
                  <Card 
                    key={badge.id}
                    className={`text-center ${earned ? '' : 'opacity-50'}`}
                  >
                    <CardContent className="p-4">
                      <div className={`w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center text-3xl ${badge.color}`}>
                        {badge.icon}
                      </div>
                      <h3 className="text-sm mb-1">
                        {language === 'ar' ? badge.nameAr : badge.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mb-2">
                        {language === 'ar' ? badge.descriptionAr : badge.description}
                      </p>
                      {earned && (
                        <UIBadge variant="secondary" className="text-xs">
                          {language === 'ar' ? 'مكتسب' : 'Earned'}
                        </UIBadge>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Rewards Tab */}
          <TabsContent value="rewards" className="space-y-6">
            <div className="grid gap-4">
              {rewards.map(reward => (
                <Card key={reward.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center text-2xl">
                        {reward.icon}
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-lg mb-1">
                          {language === 'ar' ? reward.nameAr : reward.name}
                        </h3>
                        <p className="text-muted-foreground text-sm">
                          {language === 'ar' ? reward.descriptionAr : reward.description}
                        </p>
                      </div>
                      
                      <div className="text-center">
                        <div className="text-lg text-yellow-600 mb-2">
                          {reward.pointsCost} {language === 'ar' ? 'نقطة' : 'points'}
                        </div>
                        <Button 
                          size="sm"
                          disabled={!reward.available || (user?.points || 0) < reward.pointsCost}
                          onClick={() => handleClaimReward(reward)}
                          className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
                        >
                          <Gift className="h-4 w-4 mr-1" />
                          {language === 'ar' ? 'استبدال' : 'Claim'}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}