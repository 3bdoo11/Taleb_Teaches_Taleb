import { projectId, publicAnonKey } from './supabase/info';
import { supabase } from './supabase';

export interface TestResult {
  id: string;
  name: string;
  status: 'pending' | 'success' | 'error';
  message?: string;
  details?: string;
}

export const initialTests: TestResult[] = [
  { id: 'supabase-client', name: 'Supabase Client Connection', status: 'pending' },
  { id: 'backend-health', name: 'Backend Health Check', status: 'pending' },
  { id: 'tutors-endpoint', name: 'Tutors Endpoint', status: 'pending' },
  { id: 'auth-endpoint', name: 'Auth Endpoint', status: 'pending' },
  { id: 'ai-chat-endpoint', name: 'AI Chat Endpoint', status: 'pending' },
];

export async function testSupabaseConnection(): Promise<Partial<TestResult>> {
  try {
    const { data, error } = await supabase.auth.getSession();
    return {
      status: error ? 'error' : 'success',
      message: error ? 'Failed to connect' : 'Connection successful',
      details: error?.message
    };
  } catch (error) {
    return {
      status: 'error',
      message: 'Connection failed',
      details: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

export async function testBackendHealth(): Promise<Partial<TestResult>> {
  try {
    const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-3d834758/health`, {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${publicAnonKey}` },
    });
    
    if (response.ok) {
      const data = await response.json();
      return {
        status: 'success',
        message: 'Server is running',
        details: `Response: ${JSON.stringify(data)}`
      };
    } else {
      return {
        status: 'error',
        message: `Server responded with ${response.status}`,
        details: await response.text()
      };
    }
  } catch (error) {
    return {
      status: 'error',
      message: 'Cannot reach server',
      details: error instanceof Error ? error.message : 'Network error'
    };
  }
}

export async function testTutorsEndpoint(): Promise<Partial<TestResult>> {
  try {
    const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-3d834758/tutors`, {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${publicAnonKey}` },
    });
    
    if (response.ok) {
      const data = await response.json();
      return {
        status: 'success',
        message: `Found ${data.tutors?.length || 0} tutors`,
        details: `Response structure: ${JSON.stringify(Object.keys(data))}`
      };
    } else {
      const errorText = await response.text();
      return {
        status: 'error',
        message: `HTTP ${response.status}`,
        details: errorText
      };
    }
  } catch (error) {
    return {
      status: 'error',
      message: 'Request failed',
      details: error instanceof Error ? error.message : 'Network error'
    };
  }
}

export async function testAuthEndpoint(): Promise<Partial<TestResult>> {
  try {
    const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-3d834758/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`,
      },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'testpassword',
        fullName: 'Test User',
        educationLevel: 'university',
      }),
    });
    
    const responseText = await response.text();
    let responseData;
    try {
      responseData = JSON.parse(responseText);
    } catch {
      responseData = { raw: responseText };
    }

    return {
      status: response.status < 500 ? 'success' : 'error',
      message: response.status < 500 ? 'Endpoint accessible' : 'Server error',
      details: `HTTP ${response.status}: ${JSON.stringify(responseData)}`
    };
  } catch (error) {
    return {
      status: 'error',
      message: 'Request failed',
      details: error instanceof Error ? error.message : 'Network error'
    };
  }
}

export async function testAIChatEndpoint(): Promise<Partial<TestResult>> {
  try {
    const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-3d834758/ai-chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`,
      },
      body: JSON.stringify({ message: 'test' }),
    });
    
    if (response.ok) {
      const data = await response.json();
      return {
        status: 'success',
        message: 'AI chat working',
        details: `Response: ${data.response?.substring(0, 50)}...`
      };
    } else {
      const errorText = await response.text();
      return {
        status: 'error',
        message: `HTTP ${response.status}`,
        details: errorText
      };
    }
  } catch (error) {
    return {
      status: 'error',
      message: 'Request failed',
      details: error instanceof Error ? error.message : 'Network error'
    };
  }
}