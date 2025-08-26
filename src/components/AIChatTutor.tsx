import { useState, useRef, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageThemeToggle } from './LanguageThemeToggle';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, 
  Send, 
  Mic, 
  MicOff, 
  Bot, 
  User,
  Calculator,
  Atom,
  BookOpen,
  Globe,
  Beaker,
  Brain
} from 'lucide-react';

interface AIChatTutorProps {
  onNavigate: (screen: string) => void;
}

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export function AIChatTutor({ onNavigate }: AIChatTutorProps) {
  const { theme } = useTheme();
  const { language, translations } = useLanguage();
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: language === 'ar' 
        ? 'مرحباً! أنا مدرس AI الخاص بك. كيف يمكنني مساعدتك اليوم؟' 
        : 'Hello! I\'m your AI tutor. How can I help you today?',
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const subjects = [
    { name: translations.math, icon: Calculator, color: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' },
    { name: translations.physics, icon: Atom, color: 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300' },
    { name: translations.english, icon: BookOpen, color: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' },
    { name: translations.science, icon: Beaker, color: 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300' },
    { name: translations.history, icon: Globe, color: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300' },
    { name: translations.psychology, icon: Brain, color: 'bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-300' }
  ];

  const quickSuggestions = [
    "Explain quadratic equations",
    "Help with essay writing",
    "Physics laws summary",
    "Grammar check please"
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      content: message,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setMessage('');

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: "I understand your question. Let me help you with that...",
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const handleSubjectSelect = (subject: string) => {
    const subjectMessage = `I need help with ${subject}`;
    setMessage(subjectMessage);
  };

  const handleQuickSuggestion = (suggestion: string) => {
    setMessage(suggestion);
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // Handle voice recording logic here
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className={`min-h-screen flex flex-col ${theme === 'dark' ? 'dark bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-green-50'}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b">
        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => onNavigate('dashboard')}
            className="rounded-full"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
              <Bot className="h-4 w-4 text-white" />
            </div>
            <div>
              <h1 className="text-lg">{translations.aiTutor}</h1>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-xs text-muted-foreground">{translations.online}</span>
              </div>
            </div>
          </div>
        </div>
        <LanguageThemeToggle />
      </div>

      {/* Subject Quick Selection */}
      <div className="p-4 bg-white/50 dark:bg-gray-800/50 border-b">
        <div className="space-y-3">
          <h3 className="text-sm text-muted-foreground">{translations.selectSubject}</h3>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {subjects.map((subject) => {
              const IconComponent = subject.icon;
              return (
                <Badge
                  key={subject.name}
                  variant="secondary"
                  className={`flex items-center gap-2 px-3 py-2 cursor-pointer hover:opacity-80 transition-opacity whitespace-nowrap ${subject.color}`}
                  onClick={() => handleSubjectSelect(subject.name)}
                >
                  <IconComponent className="h-4 w-4" />
                  {subject.name}
                </Badge>
              );
            })}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] ${msg.sender === 'user' ? 'order-2' : 'order-1'}`}>
              <div className="flex items-center gap-2 mb-1">
                {msg.sender === 'ai' && (
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                    <Bot className="h-3 w-3 text-white" />
                  </div>
                )}
                {msg.sender === 'user' && (
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center order-2">
                    <User className="h-3 w-3 text-white" />
                  </div>
                )}
                <span className="text-xs text-muted-foreground">
                  {formatTime(msg.timestamp)}
                </span>
              </div>
              <Card className={`${
                msg.sender === 'user' 
                  ? 'bg-gradient-to-r from-blue-600 to-green-600 text-white border-0' 
                  : 'bg-white dark:bg-gray-800 border'
              }`}>
                <CardContent className="p-3">
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Suggestions */}
      {messages.length === 1 && (
        <div className="p-4 border-t bg-white/50 dark:bg-gray-800/50">
          <h3 className="text-sm text-muted-foreground mb-3">{translations.quickSuggestions}</h3>
          <div className="grid grid-cols-2 gap-2">
            {quickSuggestions.map((suggestion, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="text-left justify-start h-auto py-2 px-3 rounded-lg"
                onClick={() => handleQuickSuggestion(suggestion)}
              >
                <span className="text-xs truncate">{suggestion}</span>
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="p-4 bg-white dark:bg-gray-800 border-t">
        <div className="flex items-center gap-2">
          <div className="flex-1 relative">
            <Input
              placeholder={translations.typeMessage}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="pr-12 rounded-full border-2 focus:border-blue-500"
            />
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleRecording}
            className={`rounded-full ${isRecording ? 'bg-red-100 text-red-600' : 'hover:bg-gray-100'}`}
          >
            {isRecording ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </Button>
          <Button
            onClick={handleSendMessage}
            size="icon"
            className="rounded-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
            disabled={!message.trim()}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}