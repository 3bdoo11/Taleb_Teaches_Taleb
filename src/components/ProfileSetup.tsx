import { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useUser, AVAILABLE_SUBJECTS, Subject } from '../contexts/UserContext';
import { LanguageThemeToggle } from './LanguageThemeToggle';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  ArrowLeft, 
  ArrowRight,
  User,
  BookOpen,
  Brain,
  GraduationCap,
  School,
  MapPin,
  Phone,
  Calendar
} from 'lucide-react';

interface ProfileSetupProps {
  onNavigate: (screen: string) => void;
}

export function ProfileSetup({ onNavigate }: ProfileSetupProps) {
  const { theme } = useTheme();
  const { language, translations } = useLanguage();
  const { user, updateProfile } = useUser();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    dateOfBirth: user?.dateOfBirth || '',
    grade: user?.grade || '',
    school: user?.school || '',
    bio: user?.bio || '',
    teachingSubjects: user?.teachingSubjects || [],
    learningSubjects: user?.learningSubjects || []
  });

  const subjectCategories = Array.from(new Set(AVAILABLE_SUBJECTS.map(s => s.category)));

  // Calculate date constraints
  const today = new Date();
  const maxDate = new Date(today.getFullYear() - 13, today.getMonth(), today.getDate()).toISOString().split('T')[0]; // Minimum age 13
  const minDate = new Date(today.getFullYear() - 50, today.getMonth(), today.getDate()).toISOString().split('T')[0]; // Maximum age 50

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleTeachingSubject = (subject: Subject) => {
    const isSelected = formData.teachingSubjects.find(s => s.id === subject.id);
    if (isSelected) {
      setFormData(prev => ({
        ...prev,
        teachingSubjects: prev.teachingSubjects.filter(s => s.id !== subject.id)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        teachingSubjects: [...prev.teachingSubjects, subject]
      }));
    }
  };

  const toggleLearningSubject = (subject: Subject) => {
    const isSelected = formData.learningSubjects.find(s => s.id === subject.id);
    if (isSelected) {
      setFormData(prev => ({
        ...prev,
        learningSubjects: prev.learningSubjects.filter(s => s.id !== subject.id)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        learningSubjects: [...prev.learningSubjects, subject]
      }));
    }
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = async () => {
    await updateProfile(formData);
    onNavigate('dashboard');
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.name.trim() && formData.phone.trim() && formData.dateOfBirth && formData.grade && formData.school.trim();
      case 2:
        return formData.teachingSubjects.length > 0;
      case 3:
        return formData.learningSubjects.length > 0;
      default:
        return false;
    }
  };

  const isValidDate = (dateString: string) => {
    if (!dateString) return false;
    const date = new Date(dateString);
    const today = new Date();
    const age = today.getFullYear() - date.getFullYear();
    return age >= 13 && age <= 50;
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-green-50'}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b sticky top-0 z-50">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => step > 1 ? setStep(step - 1) : onNavigate('register')}
          className="rounded-full"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="text-center">
          <h1 className="text-lg">{language === 'ar' ? 'إعداد الملف الشخصي' : 'Profile Setup'}</h1>
          <p className="text-sm text-muted-foreground">
            {language === 'ar' ? `الخطوة ${step} من 3` : `Step ${step} of 3`}
          </p>
        </div>
        <LanguageThemeToggle />
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 sticky top-[73px] z-40">
        <div 
          className="bg-gradient-to-r from-blue-600 to-green-600 h-2 transition-all duration-300"
          style={{ width: `${(step / 3) * 100}%` }}
        />
      </div>

      <div className="p-4 max-w-2xl mx-auto relative z-10">
        {/* Step 1: Basic Information */}
        {step === 1 && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                {language === 'ar' ? 'المعلومات الأساسية' : 'Basic Information'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium">
                  {language === 'ar' ? 'الاسم الكامل' : 'Full Name'} *
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="h-12 w-full"
                  placeholder={language === 'ar' ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-sm font-medium">
                  {language === 'ar' ? 'رقم الهاتف' : 'Phone Number'} *
                </Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10" />
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="pl-10 h-12 w-full"
                    placeholder="+20 1234567890"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dateOfBirth" className="text-sm font-medium">
                  {language === 'ar' ? 'تاريخ الميلاد' : 'Date of Birth'} *
                </Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10" />
                  <Input
                    id="dateOfBirth"
                    name="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                    className="pl-10 h-12 w-full relative z-0"
                    style={{
                      colorScheme: theme === 'dark' ? 'dark' : 'light'
                    }}
                    min={minDate}
                    max={maxDate}
                    required
                  />
                </div>
                {formData.dateOfBirth && !isValidDate(formData.dateOfBirth) && (
                  <p className="text-sm text-red-500 mt-1">
                    {language === 'ar' ? 'يجب أن يكون العمر بين 13 و 50 سنة' : 'Age must be between 13 and 50 years'}
                  </p>
                )}
                {!formData.dateOfBirth && (
                  <p className="text-sm text-muted-foreground mt-1">
                    {language === 'ar' ? 'اضغط لاختيار تاريخ الميلاد' : 'Click to select your birth date'}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">
                  {language === 'ar' ? 'الصف الدراسي' : 'Grade Level'} *
                </Label>
                <Select value={formData.grade} onValueChange={(value) => handleInputChange('grade', value)}>
                  <SelectTrigger className="h-12 w-full">
                    <SelectValue placeholder={language === 'ar' ? 'اختر الصف' : 'Select Grade'} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="9th">{language === 'ar' ? 'الصف التاسع' : '9th Grade'}</SelectItem>
                    <SelectItem value="10th">{language === 'ar' ? 'الصف العاشر' : '10th Grade'}</SelectItem>
                    <SelectItem value="11th">{language === 'ar' ? 'الصف الحادي عشر' : '11th Grade'}</SelectItem>
                    <SelectItem value="12th">{language === 'ar' ? 'الصف الثاني عشر' : '12th Grade'}</SelectItem>
                    <SelectItem value="university">{language === 'ar' ? 'الجامعة' : 'University'}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="school" className="text-sm font-medium">
                  {language === 'ar' ? 'المدرسة/الجامعة' : 'School/University'} *
                </Label>
                <div className="relative">
                  <School className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10" />
                  <Input
                    id="school"
                    name="school"
                    type="text"
                    value={formData.school}
                    onChange={(e) => handleInputChange('school', e.target.value)}
                    className="pl-10 h-12 w-full"
                    placeholder={language === 'ar' ? 'اسم المدرسة أو الجامعة' : 'School or University name'}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio" className="text-sm font-medium">
                  {language === 'ar' ? 'نبذة عنك (اختياري)' : 'About You (Optional)'}
                </Label>
                <Textarea
                  id="bio"
                  name="bio"
                  value={formData.bio}
                  onChange={(e) => handleInputChange('bio', e.target.value)}
                  className="min-h-24 w-full resize-none"
                  placeholder={language === 'ar' 
                    ? 'أخبرنا عن اهتماماتك وأهدافك التعليمية...'
                    : 'Tell us about your interests and learning goals...'
                  }
                />
              </div>

              {/* Required fields notice */}
              <div className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                <p>{language === 'ar' ? '* الحقول المطلوبة' : '* Required fields'}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Teaching Subjects */}
        {step === 2 && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5" />
                {language === 'ar' ? 'المواد التي يمكنك تدريسها' : 'Subjects You Can Teach'}
              </CardTitle>
              <p className="text-muted-foreground">
                {language === 'ar' 
                  ? 'اختر المواد التي تتقنها ويمكنك تعليمها للآخرين (اختر مادة واحدة على الأقل)'
                  : 'Select subjects you excel at and can teach to others (select at least one)'
                }
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              {subjectCategories.map(category => (
                <div key={category}>
                  <h3 className="text-lg font-medium mb-3">{category}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {AVAILABLE_SUBJECTS.filter(s => s.category === category).map(subject => {
                      const isSelected = formData.teachingSubjects.find(s => s.id === subject.id);
                      return (
                        <Button
                          key={subject.id}
                          type="button"
                          variant={isSelected ? "default" : "outline"}
                          onClick={() => toggleTeachingSubject(subject)}
                          className="h-16 justify-start p-4 text-left"
                        >
                          <div className="flex items-center gap-3 w-full">
                            <span className="text-2xl shrink-0">{subject.icon}</span>
                            <div className="text-left min-w-0">
                              <div className="text-sm font-medium truncate">
                                {language === 'ar' ? subject.nameAr : subject.name}
                              </div>
                            </div>
                          </div>
                        </Button>
                      );
                    })}
                  </div>
                </div>
              ))}
              
              {formData.teachingSubjects.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-sm font-medium mb-2">{language === 'ar' ? 'المواد المختارة:' : 'Selected Subjects:'}</h4>
                  <div className="flex flex-wrap gap-2">
                    {formData.teachingSubjects.map(subject => (
                      <Badge key={subject.id} variant="secondary" className="text-sm">
                        {subject.icon} {language === 'ar' ? subject.nameAr : subject.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {formData.teachingSubjects.length === 0 && (
                <div className="text-sm text-muted-foreground bg-yellow-50 dark:bg-yellow-950/20 p-3 rounded-lg border border-yellow-200 dark:border-yellow-800">
                  <p>{language === 'ar' ? 'اختر مادة واحدة على الأقل للمتابعة' : 'Please select at least one subject to continue'}</p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Step 3: Learning Subjects */}
        {step === 3 && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                {language === 'ar' ? 'المواد التي تريد تعلمها' : 'Subjects You Want to Learn'}
              </CardTitle>
              <p className="text-muted-foreground">
                {language === 'ar' 
                  ? 'اختر المواد التي تحتاج مساعدة فيها (اختر مادة واحدة على الأقل)'
                  : 'Select subjects you need help with (select at least one)'
                }
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              {subjectCategories.map(category => (
                <div key={category}>
                  <h3 className="text-lg font-medium mb-3">{category}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {AVAILABLE_SUBJECTS.filter(s => s.category === category).map(subject => {
                      const isSelected = formData.learningSubjects.find(s => s.id === subject.id);
                      const isTeaching = formData.teachingSubjects.find(s => s.id === subject.id);
                      return (
                        <Button
                          key={subject.id}
                          type="button"
                          variant={isSelected ? "default" : "outline"}
                          onClick={() => toggleLearningSubject(subject)}
                          disabled={!!isTeaching}
                          className="h-16 justify-start p-4 text-left"
                        >
                          <div className="flex items-center gap-3 w-full">
                            <span className="text-2xl shrink-0">{subject.icon}</span>
                            <div className="text-left min-w-0">
                              <div className="text-sm font-medium truncate">
                                {language === 'ar' ? subject.nameAr : subject.name}
                              </div>
                              {isTeaching && (
                                <div className="text-xs text-muted-foreground">
                                  {language === 'ar' ? 'تدرس هذه المادة' : 'You teach this'}
                                </div>
                              )}
                            </div>
                          </div>
                        </Button>
                      );
                    })}
                  </div>
                </div>
              ))}
              
              {formData.learningSubjects.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-sm font-medium mb-2">{language === 'ar' ? 'المواد المختارة:' : 'Selected Subjects:'}</h4>
                  <div className="flex flex-wrap gap-2">
                    {formData.learningSubjects.map(subject => (
                      <Badge key={subject.id} variant="secondary" className="text-sm">
                        {subject.icon} {language === 'ar' ? subject.nameAr : subject.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {formData.learningSubjects.length === 0 && (
                <div className="text-sm text-muted-foreground bg-blue-50 dark:bg-blue-950/20 p-3 rounded-lg border border-blue-200 dark:border-blue-800">
                  <p>{language === 'ar' ? 'اختر مادة واحدة على الأقل للمتابعة' : 'Please select at least one subject to continue'}</p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8 pb-6">
          <Button 
            type="button"
            variant="outline" 
            onClick={() => step > 1 ? setStep(step - 1) : onNavigate('register')}
            className="px-6 py-2 h-12"
          >
            {language === 'ar' ? 'السابق' : 'Back'}
          </Button>
          
          <Button 
            type="button"
            onClick={handleNext}
            disabled={!canProceed() || (step === 1 && formData.dateOfBirth && !isValidDate(formData.dateOfBirth))}
            className="px-6 py-2 h-12 bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
          >
            {step === 3 ? (
              language === 'ar' ? 'إنهاء' : 'Finish'
            ) : (
              <>
                {language === 'ar' ? 'التالي' : 'Next'}
                <ArrowRight className="h-4 w-4 ml-1" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}