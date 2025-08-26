import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export type UserRole = 'student' | 'parent' | 'teacher' | 'admin';

export interface Subject {
  id: string;
  name: string;
  nameAr: string;
  category: string;
  icon: string;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  dateOfBirth?: string;
  grade?: string;
  school?: string;
  bio?: string;
  teachingSubjects: Subject[];
  learningSubjects: Subject[];
  points: number;
  badges: Badge[];
  totalSessions: number;
  averageRating: number;
  parentId?: string; // For students
  childrenIds?: string[]; // For parents
  isVerified: boolean;
  joinedAt: string;
  lastActive: string;
  preferences: {
    language: 'en' | 'ar';
    notifications: {
      email: boolean;
      push: boolean;
      sms: boolean;
    };
    privacy: {
      showProfile: boolean;
      allowMessages: boolean;
    };
  };
}

export interface Badge {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  icon: string;
  color: string;
  earnedAt?: string;
}

interface UserContextType {
  user: UserProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: Partial<UserProfile>, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updates: Partial<UserProfile>) => Promise<boolean>;
  addTeachingSubject: (subject: Subject) => void;
  removeTeachingSubject: (subjectId: string) => void;
  addLearningSubject: (subject: Subject) => void;
  removeLearningSubject: (subjectId: string) => void;
  awardPoints: (points: number, reason: string) => void;
  awardBadge: (badge: Badge) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// Mock data for subjects
export const AVAILABLE_SUBJECTS: Subject[] = [
  { id: '1', name: 'Mathematics', nameAr: 'الرياضيات', category: 'Science', icon: '🧮' },
  { id: '2', name: 'Physics', nameAr: 'الفيزياء', category: 'Science', icon: '⚡' },
  { id: '3', name: 'Chemistry', nameAr: 'الكيمياء', category: 'Science', icon: '🧪' },
  { id: '4', name: 'Biology', nameAr: 'الأحياء', category: 'Science', icon: '🧬' },
  { id: '5', name: 'English', nameAr: 'الإنجليزية', category: 'Language', icon: '📝' },
  { id: '6', name: 'Arabic', nameAr: 'العربية', category: 'Language', icon: '📜' },
  { id: '7', name: 'French', nameAr: 'الفرنسية', category: 'Language', icon: '🇫🇷' },
  { id: '8', name: 'History', nameAr: 'التاريخ', category: 'Social Studies', icon: '🏛️' },
  { id: '9', name: 'Geography', nameAr: 'الجغرافيا', category: 'Social Studies', icon: '🌍' },
  { id: '10', name: 'Computer Science', nameAr: 'علوم الحاسوب', category: 'Technology', icon: '💻' },
  { id: '11', name: 'Art', nameAr: 'الفن', category: 'Creative', icon: '🎨' },
  { id: '12', name: 'Music', nameAr: 'الموسيقى', category: 'Creative', icon: '🎵' }
];

// Mock badges
export const AVAILABLE_BADGES: Badge[] = [
  {
    id: '1',
    name: 'First Session',
    nameAr: 'أول جلسة',
    description: 'Complete your first tutoring session',
    descriptionAr: 'أكمل أول جلسة تدريس',
    icon: '🎯',
    color: 'bg-blue-500'
  },
  {
    id: '2',
    name: 'Helpful Tutor',
    nameAr: 'مدرس مفيد',
    description: 'Receive 5-star rating from 10 students',
    descriptionAr: 'احصل على تقييم 5 نجوم من 10 طلاب',
    icon: '⭐',
    color: 'bg-yellow-500'
  },
  {
    id: '3',
    name: 'Knowledge Seeker',
    nameAr: 'طالب المعرفة',
    description: 'Complete 20 learning sessions',
    descriptionAr: 'أكمل 20 جلسة تعلم',
    icon: '📚',
    color: 'bg-green-500'
  },
  {
    id: '4',
    name: 'Subject Master',
    nameAr: 'خبير المادة',
    description: 'Teach 50 sessions in one subject',
    descriptionAr: 'علم 50 جلسة في مادة واحدة',
    icon: '👑',
    color: 'bg-purple-500'
  }
];

// Mock user database for demo purposes
const MOCK_USERS = [
  {
    email: 'ahmed@example.com',
    password: '123456',
    user: {
      id: '1',
      email: 'ahmed@example.com',
      name: 'Ahmed Taleb',
      role: 'student' as UserRole,
      avatar: '',
      phone: '+201234567890',
      grade: '12th Grade',
      school: 'Cairo International School',
      bio: 'Passionate about mathematics and physics. Love helping fellow students understand complex concepts.',
      teachingSubjects: [AVAILABLE_SUBJECTS[0], AVAILABLE_SUBJECTS[1]], // Math, Physics
      learningSubjects: [AVAILABLE_SUBJECTS[4], AVAILABLE_SUBJECTS[7]], // English, History
      points: 1250,
      badges: [AVAILABLE_BADGES[0], AVAILABLE_BADGES[2]],
      totalSessions: 45,
      averageRating: 4.8,
      isVerified: true,
      joinedAt: '2024-01-15',
      lastActive: new Date().toISOString(),
      preferences: {
        language: 'en' as const,
        notifications: {
          email: true,
          push: true,
          sms: false
        },
        privacy: {
          showProfile: true,
          allowMessages: true
        }
      }
    }
  },
  {
    email: 'teacher@example.com',
    password: 'teacher123',
    user: {
      id: '2',
      email: 'teacher@example.com',
      name: 'Dr. Sarah Ahmed',
      role: 'teacher' as UserRole,
      avatar: '',
      phone: '+201987654321',
      school: 'Cairo International School',
      bio: 'Mathematics teacher with 10 years experience.',
      teachingSubjects: [AVAILABLE_SUBJECTS[0], AVAILABLE_SUBJECTS[2]], // Math, Chemistry
      learningSubjects: [],
      points: 2500,
      badges: [AVAILABLE_BADGES[1], AVAILABLE_BADGES[3]],
      totalSessions: 150,
      averageRating: 4.9,
      isVerified: true,
      joinedAt: '2023-09-01',
      lastActive: new Date().toISOString(),
      preferences: {
        language: 'en' as const,
        notifications: {
          email: true,
          push: true,
          sms: true
        },
        privacy: {
          showProfile: true,
          allowMessages: true
        }
      }
    }
  },
  {
    email: 'parent@example.com',
    password: 'parent123',
    user: {
      id: '3',
      email: 'parent@example.com',
      name: 'Layla Hassan',
      role: 'parent' as UserRole,
      avatar: '',
      phone: '+201555444333',
      bio: 'Parent monitoring my child\'s education progress.',
      teachingSubjects: [],
      learningSubjects: [],
      points: 100,
      badges: [],
      totalSessions: 0,
      averageRating: 0,
      childrenIds: ['1'],
      isVerified: true,
      joinedAt: '2024-01-20',
      lastActive: new Date().toISOString(),
      preferences: {
        language: 'ar' as const,
        notifications: {
          email: true,
          push: true,
          sms: true
        },
        privacy: {
          showProfile: false,
          allowMessages: false
        }
      }
    }
  }
];

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('digitopia_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('digitopia_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check mock user database
      const mockUser = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      if (!mockUser) {
        setLoading(false);
        return false; // User not found
      }
      
      if (mockUser.password !== password) {
        setLoading(false);
        return false; // Wrong password
      }
      
      // Login successful
      setUser(mockUser.user);
      localStorage.setItem('digitopia_user', JSON.stringify(mockUser.user));
      setLoading(false);
      return true;
    } catch (error) {
      console.error('Login error:', error);
      setLoading(false);
      return false;
    }
  };

  const register = async (userData: Partial<UserProfile>, password: string): Promise<boolean> => {
    setLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if email already exists
      const existingUser = MOCK_USERS.find(u => u.email.toLowerCase() === userData.email?.toLowerCase());
      if (existingUser) {
        setLoading(false);
        return false; // Email already exists
      }
      
      const newUser: UserProfile = {
        id: Date.now().toString(),
        email: userData.email || '',
        name: userData.name || '',
        role: userData.role || 'student',
        teachingSubjects: userData.teachingSubjects || [],
        learningSubjects: userData.learningSubjects || [],
        points: 0,
        badges: [],
        totalSessions: 0,
        averageRating: 0,
        isVerified: false,
        joinedAt: new Date().toISOString(),
        lastActive: new Date().toISOString(),
        preferences: {
          language: 'en',
          notifications: {
            email: true,
            push: true,
            sms: false
          },
          privacy: {
            showProfile: true,
            allowMessages: true
          }
        },
        ...userData
      };

      setUser(newUser);
      localStorage.setItem('digitopia_user', JSON.stringify(newUser));
      setLoading(false);
      return true;
    } catch (error) {
      console.error('Registration error:', error);
      setLoading(false);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('digitopia_user');
  };

  const updateProfile = async (updates: Partial<UserProfile>): Promise<boolean> => {
    if (!user) return false;
    
    try {
      const updatedUser = { ...user, ...updates, lastActive: new Date().toISOString() };
      setUser(updatedUser);
      localStorage.setItem('digitopia_user', JSON.stringify(updatedUser));
      return true;
    } catch (error) {
      console.error('Profile update error:', error);
      return false;
    }
  };

  const addTeachingSubject = (subject: Subject) => {
    if (!user) return;
    
    const updatedUser = {
      ...user,
      teachingSubjects: [...user.teachingSubjects, subject],
      lastActive: new Date().toISOString()
    };
    setUser(updatedUser);
    localStorage.setItem('digitopia_user', JSON.stringify(updatedUser));
  };

  const removeTeachingSubject = (subjectId: string) => {
    if (!user) return;
    
    const updatedUser = {
      ...user,
      teachingSubjects: user.teachingSubjects.filter(s => s.id !== subjectId),
      lastActive: new Date().toISOString()
    };
    setUser(updatedUser);
    localStorage.setItem('digitopia_user', JSON.stringify(updatedUser));
  };

  const addLearningSubject = (subject: Subject) => {
    if (!user) return;
    
    const updatedUser = {
      ...user,
      learningSubjects: [...user.learningSubjects, subject],
      lastActive: new Date().toISOString()
    };
    setUser(updatedUser);
    localStorage.setItem('digitopia_user', JSON.stringify(updatedUser));
  };

  const removeLearningSubject = (subjectId: string) => {
    if (!user) return;
    
    const updatedUser = {
      ...user,
      learningSubjects: user.learningSubjects.filter(s => s.id !== subjectId),
      lastActive: new Date().toISOString()
    };
    setUser(updatedUser);
    localStorage.setItem('digitopia_user', JSON.stringify(updatedUser));
  };

  const awardPoints = (points: number, reason: string) => {
    if (!user) return;
    
    const updatedUser = {
      ...user,
      points: user.points + points,
      lastActive: new Date().toISOString()
    };
    setUser(updatedUser);
    localStorage.setItem('digitopia_user', JSON.stringify(updatedUser));
    
    // Show notification
    console.log(`Awarded ${points} points for: ${reason}`);
  };

  const awardBadge = (badge: Badge) => {
    if (!user) return;
    
    const updatedUser = {
      ...user,
      badges: [...user.badges, { ...badge, earnedAt: new Date().toISOString() }],
      lastActive: new Date().toISOString()
    };
    setUser(updatedUser);
    localStorage.setItem('digitopia_user', JSON.stringify(updatedUser));
    
    // Show notification
    console.log(`New badge earned: ${badge.name}`);
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    addTeachingSubject,
    removeTeachingSubject,
    addLearningSubject,
    removeLearningSubject,
    awardPoints,
    awardBadge
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}