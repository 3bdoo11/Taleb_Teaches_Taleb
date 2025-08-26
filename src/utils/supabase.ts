import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './supabase/info';

const supabaseUrl = `https://${projectId}.supabase.co`;

export const supabase = createClient(supabaseUrl, publicAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false
  }
});

export interface User {
  id: string;
  email: string;
  fullName: string;
  educationLevel: string;
  avatar?: string;
  university?: string;
  subjects?: string[];
  rating?: number;
  hourlyRate?: number;
  isAvailable?: boolean;
  createdAt: string;
}

export interface TutoringSession {
  id: string;
  tutorId: string;
  studentId: string;
  subject: string;
  scheduledAt: string;
  duration: number;
  price: number;
  status: 'scheduled' | 'completed' | 'cancelled';
  feedback?: {
    rating: number;
    comment: string;
  };
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sessionId: string;
  senderId: string;
  content: string;
  createdAt: string;
}