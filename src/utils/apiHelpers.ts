import { toast } from 'sonner@2.0.3';
import { projectId, publicAnonKey } from './supabase/info';
import { fallbackTutors, type Tutor } from './tutorData';

export async function fetchTutorsFromAPI(): Promise<{
  tutors: Tutor[];
  usingFallback: boolean;
  error: string | null;
}> {
  try {
    // First, check if the server is available
    const healthResponse = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-3d834758/health`, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
      },
    });

    if (!healthResponse.ok) {
      throw new Error('Server unavailable');
    }

    // If server is available, try to fetch tutors
    const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-3d834758/tutors`, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Server responded with status: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.tutors && data.tutors.length > 0) {
      return {
        tutors: data.tutors,
        usingFallback: false,
        error: null
      };
    } else {
      // No tutors in database, use fallback
      toast.info('Using demo tutors - database is empty');
      return {
        tutors: fallbackTutors,
        usingFallback: true,
        error: null
      };
    }
  } catch (error) {
    console.error('Error fetching tutors:', error);
    toast.info('Using demo tutors - server unavailable');
    return {
      tutors: fallbackTutors,
      usingFallback: true,
      error: 'Unable to connect to server'
    };
  }
}

export async function sendAIMessage(message: string): Promise<string> {
  const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-3d834758/ai-chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${publicAnonKey}`,
    },
    body: JSON.stringify({ message }),
  });

  if (!response.ok) {
    throw new Error('Failed to get AI response');
  }

  const data = await response.json();
  return data.response;
}

export async function bookSession(sessionData: {
  tutorId: string;
  subject: string;
  scheduledAt: string;
  duration: number;
  price: number;
}) {
  // Check if user is logged in using our UserContext structure
  const user = localStorage.getItem('digitopia_user');
  if (!user) {
    throw new Error('Please log in to book a session');
  }

  let userData;
  try {
    userData = JSON.parse(user);
    if (!userData.id || !userData.email) {
      throw new Error('Invalid user session');
    }
  } catch (error) {
    throw new Error('Please log in to book a session');
  }

  // Try to book session with the server first
  try {
    const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-3d834758/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`,
      },
      body: JSON.stringify({
        ...sessionData,
        userId: userData.id,
        userEmail: userData.email
      }),
    });

    if (!response.ok) {
      throw new Error('Server booking failed');
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.log('Server booking failed, using mock booking:', error);
    
    // Fallback to mock booking for demo purposes
    const mockSession = {
      id: `session_${Date.now()}`,
      tutorId: sessionData.tutorId,
      studentId: userData.id,
      studentName: userData.name,
      studentEmail: userData.email,
      subject: sessionData.subject,
      scheduledAt: sessionData.scheduledAt,
      duration: sessionData.duration,
      price: sessionData.price,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      paymentStatus: 'pending',
      sessionType: 'scheduled',
      notes: `${sessionData.subject} session scheduled with ${userData.name}`
    };

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return {
      session: mockSession,
      success: true,
      message: 'Session booked successfully (demo mode)'
    };
  }
}

// Add a helper function to check if user is authenticated
export function isUserAuthenticated(): boolean {
  try {
    const user = localStorage.getItem('digitopia_user');
    if (!user) return false;
    
    const userData = JSON.parse(user);
    return userData.id && userData.email;
  } catch (error) {
    return false;
  }
}

// Get current user data
export function getCurrentUser() {
  try {
    const user = localStorage.getItem('digitopia_user');
    if (!user) return null;
    
    return JSON.parse(user);
  } catch (error) {
    return null;
  }
}