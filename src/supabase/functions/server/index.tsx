import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

app.use('*', logger(console.log));
app.use('*', cors({
  origin: '*',
  credentials: false,
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
);

// Health check endpoint
app.get('/make-server-3d834758/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Helper function to verify user authentication
async function verifyAuth(request: Request) {
  const accessToken = request.headers.get('Authorization')?.split(' ')[1];
  if (!accessToken) {
    throw new Error('No access token provided');
  }
  
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (error || !user) {
    throw new Error('Invalid access token');
  }
  
  return user;
}

// User registration
app.post('/make-server-3d834758/auth/signup', async (c) => {
  try {
    const { email, password, fullName, educationLevel } = await c.req.json();
    
    console.log(`Attempting signup for email: ${email}`);
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { 
        fullName, 
        educationLevel 
      },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });
    
    if (error) {
      console.log('Signup error:', error);
      return c.json({ error: error.message }, 400);
    }
    
    console.log(`User created successfully: ${data.user.id}`);
    
    // Store user profile in KV store
    const userProfile = {
      id: data.user.id,
      email,
      fullName,
      educationLevel,
      subjects: [],
      rating: 0,
      hourlyRate: 0,
      isAvailable: true,
      createdAt: new Date().toISOString()
    };
    
    await kv.set(`user:${data.user.id}`, JSON.stringify(userProfile));
    console.log(`User profile stored for: ${data.user.id}`);
    
    return c.json({ user: data.user, profile: userProfile });
  } catch (error) {
    console.error('Signup error:', error);
    return c.json({ error: 'Internal server error during signup' }, 500);
  }
});

// Get user profile
app.get('/make-server-3d834758/profile/:userId', async (c) => {
  try {
    const userId = c.req.param('userId');
    console.log(`Fetching profile for user: ${userId}`);
    
    const profileData = await kv.get(`user:${userId}`);
    
    if (!profileData) {
      console.log(`Profile not found for user: ${userId}`);
      return c.json({ error: 'User profile not found' }, 404);
    }
    
    const profile = JSON.parse(profileData);
    console.log(`Profile found for user: ${userId}`);
    return c.json({ profile });
  } catch (error) {
    console.error('Get profile error:', error);
    return c.json({ error: 'Error fetching user profile' }, 500);
  }
});

// Update user profile
app.put('/make-server-3d834758/profile', async (c) => {
  try {
    const user = await verifyAuth(c.req.raw);
    const updates = await c.req.json();
    
    const existingProfile = await kv.get(`user:${user.id}`);
    if (!existingProfile) {
      return c.json({ error: 'User profile not found' }, 404);
    }
    
    const profile = JSON.parse(existingProfile);
    const updatedProfile = { ...profile, ...updates };
    
    await kv.set(`user:${user.id}`, JSON.stringify(updatedProfile));
    
    return c.json({ profile: updatedProfile });
  } catch (error) {
    console.error('Update profile error:', error);
    return c.json({ error: 'Error updating user profile' }, 500);
  }
});

// Get all tutors
app.get('/make-server-3d834758/tutors', async (c) => {
  try {
    console.log('Fetching all tutors...');
    
    const allUsers = await kv.getByPrefix('user:');
    console.log(`Found ${allUsers.length} users in database`);
    
    const tutors = allUsers
      .map(userData => {
        try {
          return JSON.parse(userData);
        } catch (e) {
          console.error('Error parsing user data:', e);
          return null;
        }
      })
      .filter(user => user !== null && user.subjects && user.subjects.length > 0)
      .map(tutor => ({
        id: tutor.id,
        name: tutor.fullName,
        subjects: tutor.subjects,
        rating: tutor.rating || 4.5,
        hourlyRate: tutor.hourlyRate || 25,
        university: tutor.university || 'University',
        avatar: tutor.avatar,
        isAvailable: tutor.isAvailable
      }));
    
    console.log(`Returning ${tutors.length} tutors`);
    return c.json({ tutors });
  } catch (error) {
    console.error('Get tutors error:', error);
    return c.json({ error: 'Error fetching tutors' }, 500);
  }
});

// Create tutoring session
app.post('/make-server-3d834758/sessions', async (c) => {
  try {
    const user = await verifyAuth(c.req.raw);
    const { tutorId, subject, scheduledAt, duration, price } = await c.req.json();
    
    const sessionId = `session:${Date.now()}:${user.id}`;
    const session = {
      id: sessionId,
      tutorId,
      studentId: user.id,
      subject,
      scheduledAt,
      duration,
      price,
      status: 'scheduled',
      createdAt: new Date().toISOString()
    };
    
    await kv.set(sessionId, JSON.stringify(session));
    
    return c.json({ session });
  } catch (error) {
    console.error('Create session error:', error);
    return c.json({ error: 'Error creating tutoring session' }, 500);
  }
});

// Get user's sessions
app.get('/make-server-3d834758/sessions', async (c) => {
  try {
    const user = await verifyAuth(c.req.raw);
    const allSessions = await kv.getByPrefix('session:');
    
    const userSessions = allSessions
      .map(sessionData => {
        try {
          return JSON.parse(sessionData);
        } catch (e) {
          return null;
        }
      })
      .filter(session => session !== null && (session.studentId === user.id || session.tutorId === user.id));
    
    return c.json({ sessions: userSessions });
  } catch (error) {
    console.error('Get sessions error:', error);
    return c.json({ error: 'Error fetching user sessions' }, 500);
  }
});

// Submit feedback
app.post('/make-server-3d834758/feedback', async (c) => {
  try {
    const user = await verifyAuth(c.req.raw);
    const { sessionId, rating, comment } = await c.req.json();
    
    const sessionData = await kv.get(sessionId);
    if (!sessionData) {
      return c.json({ error: 'Session not found' }, 404);
    }
    
    const session = JSON.parse(sessionData);
    if (session.studentId !== user.id) {
      return c.json({ error: 'Not authorized to submit feedback for this session' }, 403);
    }
    
    session.feedback = { rating, comment };
    session.status = 'completed';
    
    await kv.set(sessionId, JSON.stringify(session));
    
    return c.json({ message: 'Feedback submitted successfully' });
  } catch (error) {
    console.error('Submit feedback error:', error);
    return c.json({ error: 'Error submitting feedback' }, 500);
  }
});

// AI Chat endpoint
app.post('/make-server-3d834758/ai-chat', async (c) => {
  try {
    const { message } = await c.req.json();
    
    // Simple AI response logic (in a real app, you'd integrate with OpenAI or similar)
    const responses = [
      "That's a great question! Let me help you understand this concept step by step...",
      "I can definitely help with that. Here's how you can approach this problem:",
      "This is a common topic students ask about. Let me break it down for you:",
      "Excellent question! This concept is fundamental to understanding the subject.",
      "I'm here to help! Let's work through this together."
    ];
    
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    
    return c.json({ 
      response: randomResponse,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('AI chat error:', error);
    return c.json({ error: 'Error processing AI chat message' }, 500);
  }
});

// Catch all for debugging
app.all('*', (c) => {
  console.log(`Unmatched route: ${c.req.method} ${c.req.url}`);
  return c.json({ error: 'Not found', method: c.req.method, path: c.req.url }, 404);
});

Deno.serve(app.fetch);