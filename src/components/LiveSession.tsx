import { useState, useRef } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Phone,
  MessageCircle,
  Share,
  FileUp,
  Palette,
  Eraser,
  Circle,
  Square,
  Minus,
  Send,
  Clock,
  User
} from 'lucide-react';

interface LiveSessionProps {
  onNavigate: (screen: string) => void;
}

export function LiveSession({ onNavigate }: LiveSessionProps) {
  const { theme } = useTheme();
  const { language, translations } = useLanguage();
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [selectedTool, setSelectedTool] = useState('pen');
  const [selectedColor, setSelectedColor] = useState('#000000');
  const [chatMessage, setChatMessage] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { id: '1', sender: 'Ahmed Hassan', message: 'Welcome to our session! Let\'s start with quadratic equations.', time: '14:30' },
    { id: '2', sender: 'You', message: 'Thank you! I\'m ready to learn.', time: '14:31' }
  ]);
  const [sessionTime, setSessionTime] = useState('45:32');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const tools = [
    { id: 'pen', icon: Minus, label: 'Pen' },
    { id: 'eraser', icon: Eraser, label: 'Eraser' },
    { id: 'circle', icon: Circle, label: 'Circle' },
    { id: 'square', icon: Square, label: 'Rectangle' }
  ];

  const colors = ['#000000', '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF'];

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return;
    
    const newMessage = {
      id: Date.now().toString(),
      sender: 'You',
      message: chatMessage,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };
    
    setChatMessages(prev => [...prev, newMessage]);
    setChatMessage('');
  };

  const handleEndSession = () => {
    onNavigate('feedback');
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark bg-gray-900' : 'bg-gray-100'}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 border-b">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-green-600 flex items-center justify-center">
            <User className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg">Session with Ahmed Hassan</h1>
            <p className="text-sm text-muted-foreground">Mathematics - Quadratic Equations</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
            <Clock className="h-3 w-3 mr-1" />
            {sessionTime}
          </Badge>
          <Button 
            variant="destructive" 
            size="sm"
            onClick={handleEndSession}
            className="bg-red-600 hover:bg-red-700"
          >
            <Phone className="h-4 w-4 mr-1" />
            End Session
          </Button>
        </div>
      </div>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Video Area */}
          <div className="flex-1 relative bg-black">
            {/* Main Video (Tutor) */}
            <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
              <div className="text-center text-white">
                <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-600 to-green-600 flex items-center justify-center mx-auto mb-4">
                  <User className="h-12 w-12" />
                </div>
                <p className="text-lg">Ahmed Hassan</p>
                <p className="text-sm opacity-80">Mathematics Tutor</p>
              </div>
            </div>
            
            {/* Student Video (Small) */}
            <div className="absolute top-4 right-4 w-48 h-36 bg-gray-800 rounded-lg border-2 border-white/20 flex items-center justify-center">
              <div className="text-center text-white">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center mx-auto mb-2">
                  <User className="h-6 w-6" />
                </div>
                <p className="text-sm">You</p>
              </div>
            </div>

            {/* Controls */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/50 backdrop-blur-sm p-4 rounded-full">
              <Button
                variant={isMicOn ? "secondary" : "destructive"}
                size="icon"
                onClick={() => setIsMicOn(!isMicOn)}
                className="rounded-full"
              >
                {isMicOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
              </Button>
              
              <Button
                variant={isVideoOn ? "secondary" : "destructive"}
                size="icon"
                onClick={() => setIsVideoOn(!isVideoOn)}
                className="rounded-full"
              >
                {isVideoOn ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
              </Button>
              
              <Button variant="secondary" size="icon" className="rounded-full">
                <Share className="h-5 w-5" />
              </Button>
              
              <Button variant="secondary" size="icon" className="rounded-full">
                <FileUp className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Whiteboard Area */}
          <div className="h-80 bg-white dark:bg-gray-800 border-t">
            <div className="h-full flex">
              {/* Whiteboard Tools */}
              <div className="w-16 bg-gray-50 dark:bg-gray-900 border-r flex flex-col items-center py-4 gap-2">
                {tools.map((tool) => {
                  const IconComponent = tool.icon;
                  return (
                    <Button
                      key={tool.id}
                      variant={selectedTool === tool.id ? "default" : "ghost"}
                      size="icon"
                      onClick={() => setSelectedTool(tool.id)}
                      className="w-10 h-10"
                    >
                      <IconComponent className="h-4 w-4" />
                    </Button>
                  );
                })}
                
                {/* Color Palette */}
                <div className="mt-4 space-y-1">
                  {colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-6 h-6 rounded-full border-2 ${
                        selectedColor === color ? 'border-gray-600' : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              
              {/* Canvas */}
              <div className="flex-1 relative">
                <canvas
                  ref={canvasRef}
                  className="w-full h-full cursor-crosshair"
                  width={800}
                  height={320}
                />
                <div className="absolute top-2 left-2 text-sm text-muted-foreground">
                  Shared Whiteboard - Use tools on the left to draw
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Sidebar */}
        <div className="w-80 bg-white dark:bg-gray-800 border-l flex flex-col">
          <div className="p-4 border-b">
            <h3 className="text-lg flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              Chat
            </h3>
          </div>
          
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {chatMessages.map((msg) => (
              <div key={msg.id} className={`${msg.sender === 'You' ? 'text-right' : 'text-left'}`}>
                <div className={`inline-block max-w-[80%] p-3 rounded-lg ${
                  msg.sender === 'You' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 dark:bg-gray-700'
                }`}>
                  <p className="text-sm">{msg.message}</p>
                  <p className="text-xs opacity-70 mt-1">{msg.time}</p>
                </div>
                {msg.sender !== 'You' && (
                  <p className="text-xs text-muted-foreground mt-1">{msg.sender}</p>
                )}
              </div>
            ))}
          </div>
          
          {/* Message Input */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                placeholder="Type a message..."
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1"
              />
              <Button 
                onClick={handleSendMessage}
                size="icon"
                disabled={!chatMessage.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}