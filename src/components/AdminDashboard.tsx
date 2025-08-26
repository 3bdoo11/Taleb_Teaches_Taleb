import { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useUser } from '../contexts/UserContext';
import { LanguageThemeToggle } from './LanguageThemeToggle';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  ArrowLeft, 
  Users, 
  BookOpen, 
  TrendingUp, 
  Clock, 
  Star,
  Award,
  AlertCircle,
  CheckCircle,
  Calendar,
  FileText,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react';

interface StudentProgress {
  id: string;
  name: string;
  avatar?: string;
  grade: string;
  subjects: {
    name: string;
    progress: number;
    grade: string;
    sessionsCompleted: number;
    nextSession?: string;
  }[];
  totalSessions: number;
  averageRating: number;
  points: number;
  badges: number;
  lastActive: string;
  parentConcerns: string[];
}

interface AdminDashboardProps {
  onNavigate: (screen: string) => void;
}

export function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const { theme } = useTheme();
  const { language } = useLanguage();
  const { user } = useUser();
  const [selectedTimeRange, setSelectedTimeRange] = useState('month');
  const [selectedStudent, setSelectedStudent] = useState('all');

  // Mock data for students under supervision
  const studentsData: StudentProgress[] = [
    {
      id: '1',
      name: 'Ahmed Taleb',
      avatar: '',
      grade: '12th Grade',
      subjects: [
        { name: 'Mathematics', progress: 85, grade: 'A-', sessionsCompleted: 12, nextSession: '2024-01-20 15:00' },
        { name: 'Physics', progress: 72, grade: 'B+', sessionsCompleted: 8, nextSession: '2024-01-22 16:00' },
        { name: 'English', progress: 95, grade: 'A', sessionsCompleted: 15 }
      ],
      totalSessions: 35,
      averageRating: 4.8,
      points: 1250,
      badges: 5,
      lastActive: '2024-01-18 14:30',
      parentConcerns: ['Needs more practice with calculus', 'Excellent progress in English']
    },
    {
      id: '2',
      name: 'Layla Hassan',
      avatar: '',
      grade: '11th Grade',
      subjects: [
        { name: 'Chemistry', progress: 68, grade: 'B', sessionsCompleted: 10, nextSession: '2024-01-21 14:00' },
        { name: 'Biology', progress: 88, grade: 'A-', sessionsCompleted: 14 },
        { name: 'Arabic', progress: 92, grade: 'A', sessionsCompleted: 12 }
      ],
      totalSessions: 36,
      averageRating: 4.6,
      points: 980,
      badges: 4,
      lastActive: '2024-01-18 10:15',
      parentConcerns: ['Chemistry lab work needs improvement']
    }
  ];

  const overallStats = {
    totalStudents: studentsData.length,
    totalSessions: studentsData.reduce((sum, student) => sum + student.totalSessions, 0),
    averageProgress: studentsData.reduce((sum, student) => 
      sum + student.subjects.reduce((subSum, subject) => subSum + subject.progress, 0) / student.subjects.length, 0
    ) / studentsData.length,
    upcomingSessions: studentsData.reduce((sum, student) => 
      sum + student.subjects.filter(subject => subject.nextSession).length, 0
    )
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
        <h1 className="text-lg">
          {user?.role === 'parent' 
            ? (language === 'ar' ? 'لوحة تحكم الوالدين' : 'Parent Dashboard')
            : (language === 'ar' ? 'لوحة تحكم المعلم' : 'Teacher Dashboard')
          }
        </h1>
        <LanguageThemeToggle />
      </div>

      <div className="p-4 space-y-6">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">{language === 'ar' ? 'هذا الأسبوع' : 'This Week'}</SelectItem>
              <SelectItem value="month">{language === 'ar' ? 'هذا الشهر' : 'This Month'}</SelectItem>
              <SelectItem value="quarter">{language === 'ar' ? 'هذا الفصل' : 'This Quarter'}</SelectItem>
              <SelectItem value="year">{language === 'ar' ? 'هذا العام' : 'This Year'}</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={selectedStudent} onValueChange={setSelectedStudent}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{language === 'ar' ? 'جميع الطلاب' : 'All Students'}</SelectItem>
              {studentsData.map(student => (
                <SelectItem key={student.id} value={student.id}>{student.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Users className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <div className="text-2xl mb-1">{overallStats.totalStudents}</div>
              <div className="text-sm text-muted-foreground">
                {language === 'ar' ? 'الطلاب' : 'Students'}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <BookOpen className="h-8 w-8 mx-auto mb-2 text-green-600" />
              <div className="text-2xl mb-1">{overallStats.totalSessions}</div>
              <div className="text-sm text-muted-foreground">
                {language === 'ar' ? 'إجمالي الجلسات' : 'Total Sessions'}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <TrendingUp className="h-8 w-8 mx-auto mb-2 text-purple-600" />
              <div className="text-2xl mb-1">{Math.round(overallStats.averageProgress)}%</div>
              <div className="text-sm text-muted-foreground">
                {language === 'ar' ? 'متوسط التقدم' : 'Avg Progress'}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Calendar className="h-8 w-8 mx-auto mb-2 text-orange-600" />
              <div className="text-2xl mb-1">{overallStats.upcomingSessions}</div>
              <div className="text-sm text-muted-foreground">
                {language === 'ar' ? 'جلسات قادمة' : 'Upcoming'}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">
              {language === 'ar' ? 'نظرة عامة' : 'Overview'}
            </TabsTrigger>
            <TabsTrigger value="progress">
              {language === 'ar' ? 'التقدم' : 'Progress'}
            </TabsTrigger>
            <TabsTrigger value="sessions">
              {language === 'ar' ? 'الجلسات' : 'Sessions'}
            </TabsTrigger>
            <TabsTrigger value="reports">
              {language === 'ar' ? 'التقارير' : 'Reports'}
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {studentsData.map(student => (
              <Card key={student.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={student.avatar} />
                      <AvatarFallback className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-lg">{student.name}</h3>
                      <p className="text-sm text-muted-foreground">{student.grade}</p>
                    </div>
                    <div className="ml-auto flex gap-2">
                      <Badge variant="secondary">
                        <Star className="h-3 w-3 mr-1" />
                        {student.averageRating}
                      </Badge>
                      <Badge variant="secondary">
                        <Award className="h-3 w-3 mr-1" />
                        {student.badges}
                      </Badge>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Subject Progress */}
                  <div className="grid gap-4">
                    {student.subjects.map((subject, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">{subject.name}</span>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{subject.grade}</Badge>
                            <span className="text-sm text-muted-foreground">
                              {subject.progress}%
                            </span>
                          </div>
                        </div>
                        <Progress value={subject.progress} className="h-2" />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{subject.sessionsCompleted} sessions completed</span>
                          {subject.nextSession && (
                            <span>Next: {new Date(subject.nextSession).toLocaleDateString()}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Concerns */}
                  {student.parentConcerns.length > 0 && (
                    <div className="mt-4">
                      <h4 className="text-sm mb-2 flex items-center gap-2">
                        <AlertCircle className="h-4 w-4" />
                        {language === 'ar' ? 'ملاحظات' : 'Notes'}
                      </h4>
                      <div className="space-y-1">
                        {student.parentConcerns.map((concern, index) => (
                          <div key={index} className="text-sm text-muted-foreground bg-muted/50 p-2 rounded">
                            {concern}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Progress Tab */}
          <TabsContent value="progress" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  {language === 'ar' ? 'تحليل التقدم' : 'Progress Analysis'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Subject Performance Chart */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm mb-4">{language === 'ar' ? 'الأداء بالمواد' : 'Performance by Subject'}</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Mathematics</span>
                          <div className="flex items-center gap-2">
                            <Progress value={85} className="w-24 h-2" />
                            <span className="text-sm">85%</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Physics</span>
                          <div className="flex items-center gap-2">
                            <Progress value={72} className="w-24 h-2" />
                            <span className="text-sm">72%</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">English</span>
                          <div className="flex items-center gap-2">
                            <Progress value={95} className="w-24 h-2" />
                            <span className="text-sm">95%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-sm mb-4">{language === 'ar' ? 'النشاط الأسبوعي' : 'Weekly Activity'}</h4>
                      <div className="grid grid-cols-7 gap-1">
                        {Array.from({ length: 7 }, (_, i) => (
                          <div 
                            key={i} 
                            className={`h-8 rounded text-xs flex items-center justify-center ${
                              i < 5 ? 'bg-green-200 dark:bg-green-800' : 'bg-gray-200 dark:bg-gray-700'
                            }`}
                          >
                            {i + 1}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Sessions Tab */}
          <TabsContent value="sessions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  {language === 'ar' ? 'جدول الجلسات' : 'Session Schedule'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full" />
                      <div>
                        <p className="text-sm">Mathematics with Sarah Ahmed</p>
                        <p className="text-xs text-muted-foreground">Today, 3:00 PM - 4:00 PM</p>
                      </div>
                    </div>
                    <Badge variant="secondary">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Confirmed
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full" />
                      <div>
                        <p className="text-sm">Physics with Mohamed Ali</p>
                        <p className="text-xs text-muted-foreground">Tomorrow, 4:00 PM - 5:00 PM</p>
                      </div>
                    </div>
                    <Badge variant="outline">Pending</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  {language === 'ar' ? 'التقارير' : 'Reports'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  <Button variant="outline" className="justify-start h-12">
                    <PieChart className="h-4 w-4 mr-3" />
                    {language === 'ar' ? 'تقرير التقدم الشهري' : 'Monthly Progress Report'}
                  </Button>
                  <Button variant="outline" className="justify-start h-12">
                    <Activity className="h-4 w-4 mr-3" />
                    {language === 'ar' ? 'تقرير الحضور' : 'Attendance Report'}
                  </Button>
                  <Button variant="outline" className="justify-start h-12">
                    <BarChart3 className="h-4 w-4 mr-3" />
                    {language === 'ar' ? 'تحليل الأداء' : 'Performance Analysis'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}