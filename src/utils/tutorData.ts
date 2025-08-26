export interface Tutor {
  id: string;
  name: string;
  subjects: string[];
  rating: number;
  hourlyRate: number;
  university: string;
  avatar?: string;
  isAvailable: boolean;
}

export const fallbackTutors: Tutor[] = [
  {
    id: 'sample-1',
    name: 'Sarah Ahmed',
    subjects: ['Mathematics', 'Physics'],
    rating: 4.9,
    hourlyRate: 25,
    university: 'Cairo University',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
    isAvailable: true
  },
  {
    id: 'sample-2',
    name: 'Mohamed Ali',
    subjects: ['Physics', 'Chemistry'],
    rating: 4.8,
    hourlyRate: 30,
    university: 'AUC',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    isAvailable: true
  },
  {
    id: 'sample-3',
    name: 'Layla Hassan',
    subjects: ['Programming', 'Computer Science'],
    rating: 5.0,
    hourlyRate: 35,
    university: 'Alexandria University',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    isAvailable: true
  },
  {
    id: 'sample-4',
    name: 'Omar Mahmoud',
    subjects: ['English', 'Literature'],
    rating: 4.7,
    hourlyRate: 20,
    university: 'GUC',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    isAvailable: true
  },
  {
    id: 'sample-5',
    name: 'Fatma Hassan',
    subjects: ['Biology', 'Chemistry'],
    rating: 4.6,
    hourlyRate: 28,
    university: 'Ain Shams University',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
    isAvailable: true
  },
  {
    id: 'sample-6',
    name: 'Ahmed Khaled',
    subjects: ['Mathematics', 'Engineering'],
    rating: 4.8,
    hourlyRate: 32,
    university: 'Cairo University',
    avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=100&h=100&fit=crop&crop=face',
    isAvailable: false
  }
];