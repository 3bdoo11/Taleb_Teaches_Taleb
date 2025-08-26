import { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { UserProvider } from './contexts/UserContext';
import { LandingPage } from './components/LandingPage';
import { OnboardingScreen } from './components/OnboardingScreen';
import { RegisterScreen } from './components/RegisterScreen';
import { LoginScreen } from './components/LoginScreen';
import { ForgotPasswordScreen } from './components/ForgotPasswordScreen';
import { ProfileSetup } from './components/ProfileSetup';
import { Dashboard } from './components/Dashboard';
import { SearchTutors } from './components/SearchTutors';
import { TutorProfile } from './components/TutorProfile';
import { BookingScreen } from './components/BookingScreen';
import { AIChatTutor } from './components/AIChatTutor';
import { AIMatching } from './components/AIMatching';
import { LiveSession } from './components/LiveSession';
import { ScheduleSession } from './components/ScheduleSession';
import { PaymentScreen } from './components/PaymentScreen';
import { FeedbackScreen } from './components/FeedbackScreen';
import { WalletScreen } from './components/WalletScreen';
import { AdminDashboard } from './components/AdminDashboard';
import { GamificationHub } from './components/GamificationHub';
import { DebugScreen } from './components/DebugScreen';
import { Toaster } from './components/ui/sonner';

type Screen = 
  | 'landing' 
  | 'onboarding' 
  | 'register' 
  | 'login' 
  | 'forgot-password'
  | 'profile-setup'
  | 'dashboard' 
  | 'search' 
  | 'tutor-profile'
  | 'booking'
  | 'ai-chat'
  | 'ai-matching'
  | 'live-session'
  | 'schedule' 
  | 'payment' 
  | 'feedback'
  | 'wallet'
  | 'admin-dashboard'
  | 'gamification'
  | 'debug';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen as Screen);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'landing':
        return <LandingPage onNavigate={handleNavigate} />;
      case 'onboarding':
        return <OnboardingScreen onNavigate={handleNavigate} />;
      case 'register':
        return <RegisterScreen onNavigate={handleNavigate} />;
      case 'login':
        return <LoginScreen onNavigate={handleNavigate} />;
      case 'forgot-password':
        return <ForgotPasswordScreen onNavigate={handleNavigate} />;
      case 'profile-setup':
        return <ProfileSetup onNavigate={handleNavigate} />;
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'search':
        return <SearchTutors onNavigate={handleNavigate} />;
      case 'tutor-profile':
        return <TutorProfile onNavigate={handleNavigate} />;
      case 'booking':
        return <BookingScreen onNavigate={handleNavigate} />;
      case 'ai-chat':
        return <AIChatTutor onNavigate={handleNavigate} />;
      case 'ai-matching':
        return <AIMatching onNavigate={handleNavigate} />;
      case 'live-session':
        return <LiveSession onNavigate={handleNavigate} />;
      case 'schedule':
        return <ScheduleSession onNavigate={handleNavigate} />;
      case 'payment':
        return <PaymentScreen onNavigate={handleNavigate} />;
      case 'feedback':
        return <FeedbackScreen onNavigate={handleNavigate} />;
      case 'wallet':
        return <WalletScreen onNavigate={handleNavigate} />;
      case 'admin-dashboard':
        return <AdminDashboard onNavigate={handleNavigate} />;
      case 'gamification':
        return <GamificationHub onNavigate={handleNavigate} />;
      case 'debug':
        return <DebugScreen onNavigate={handleNavigate} />;
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <ThemeProvider>
      <LanguageProvider>
        <UserProvider>
          <div className="min-h-screen">
            {renderScreen()}
            <Toaster />
          </div>
        </UserProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}