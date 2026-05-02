import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Mic, MicOff, Video, VideoOff, MonitorUp, 
  MessageSquare, Users, Settings, PhoneOff, 
  Send, MoreVertical, Hand, X
} from 'lucide-react';

type LiveChatMessage = {
  id: number;
  sender: string;
  text: string;
  time: string;
  isSystem?: boolean;
  isTeacher?: boolean;
};

export function LiveSessionRoom() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isHandRaised, setIsHandRaised] = useState(false);
  const [messages, setMessages] = useState<LiveChatMessage[]>([
    { id: 1, sender: 'System', text: 'Welcome to the live session!', time: '10:00 AM', isSystem: true },
    { id: 2, sender: 'Mr. Chidi', text: 'Hello everyone, we will start in 2 minutes.', time: '10:01 AM', isTeacher: true },
  ]);
  const [newMessage, setNewMessage] = useState('');

  // Auto-hide chat on mobile initially
  useEffect(() => {
    if (window.innerWidth >= 1024) {
      setIsChatOpen(true);
    }
  }, []);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    
    setMessages([
      ...messages,
      {
        id: Date.now(),
        sender: 'You',
        text: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isTeacher: false,
      }
    ]);
    setNewMessage('');
  };

  const handleLeave = () => {
    // In a real app, clean up WebRTC connections here
    navigate(-1);
  };

  return (
    <div className="fixed inset-0 z-100 bg-background flex flex-col overflow-hidden">
      {/* Top Bar */}
      <header className="h-16 border-b border-border/50 bg-card/50 backdrop-blur-md flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-3">
          <Badge variant="destructive" className="animate-pulse px-2 py-0.5 text-xs">LIVE</Badge>
          <h1 className="font-bold text-sm sm:text-lg truncate max-w-50 sm:max-w-md">
            Advanced Algebra - Session {roomId}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="hidden sm:flex items-center gap-1">
            <Users className="h-3 w-3" /> 24
          </Badge>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Settings className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Video Grid */}
        <div className={`flex-1 p-2 sm:p-4 transition-all duration-300 ${isChatOpen ? 'lg:pr-80' : ''}`}>
          <div className="w-full h-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4 auto-rows-fr">
            {/* Main Speaker / Screen Share */}
            <div className="md:col-span-2 lg:col-span-2 row-span-2 bg-muted rounded-xl sm:rounded-2xl overflow-hidden relative border border-border/50 shadow-sm group">
              <img 
                src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80" 
                alt="Teacher Screen" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-background/80 backdrop-blur-md px-3 py-1.5 rounded-full text-sm font-medium border border-border/50 flex items-center gap-2">
                Mr. Chidi (Host)
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              </div>
            </div>

            {/* Participant 1 (You) */}
            <div className="bg-muted rounded-xl sm:rounded-2xl overflow-hidden relative border border-border/50 shadow-sm">
              {isVideoOff ? (
                <div className="w-full h-full flex items-center justify-center bg-card">
                  <div className="h-20 w-20 rounded-full bg-primary/20 flex items-center justify-center text-3xl font-bold text-primary">
                    Y
                  </div>
                </div>
              ) : (
                <img 
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=You" 
                  alt="You" 
                  className="w-full h-full object-cover bg-card"
                />
              )}
              <div className="absolute bottom-3 left-3 bg-background/80 backdrop-blur-md px-2 py-1 rounded-md text-xs font-medium border border-border/50 flex items-center gap-1">
                You
                {isMuted && <MicOff className="h-3 w-3 text-destructive" />}
              </div>
              {isHandRaised && (
                <div className="absolute top-3 right-3 bg-yellow-500/20 text-yellow-500 p-1.5 rounded-full backdrop-blur-md">
                  <Hand className="h-4 w-4" />
                </div>
              )}
            </div>

            {/* Participant 2 */}
            <div className="bg-muted rounded-xl sm:rounded-2xl overflow-hidden relative border border-border/50 shadow-sm hidden md:block">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" 
                alt="Sarah" 
                className="w-full h-full object-cover bg-card"
              />
              <div className="absolute bottom-3 left-3 bg-background/80 backdrop-blur-md px-2 py-1 rounded-md text-xs font-medium border border-border/50">
                Sarah O.
              </div>
            </div>
            
            {/* Participant 3 */}
            <div className="bg-muted rounded-xl sm:rounded-2xl overflow-hidden relative border border-border/50 shadow-sm hidden lg:block">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=David" 
                alt="David" 
                className="w-full h-full object-cover bg-card"
              />
              <div className="absolute bottom-3 left-3 bg-background/80 backdrop-blur-md px-2 py-1 rounded-md text-xs font-medium border border-border/50">
                David M.
              </div>
            </div>
          </div>
        </div>

        {/* Chat Sidebar */}
        <motion.div 
          initial={{ x: '100%' }}
          animate={{ x: isChatOpen ? 0 : '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="absolute right-0 top-0 bottom-0 w-full sm:w-80 bg-card border-l border-border/50 flex flex-col shadow-2xl z-20"
        >
          <div className="p-4 border-b border-border/50 flex items-center justify-between shrink-0">
            <h3 className="font-bold flex items-center gap-2">
              <MessageSquare className="h-4 w-4" /> Session Chat
            </h3>
            <Button variant="ghost" size="icon" className="lg:hidden rounded-full" onClick={() => setIsChatOpen(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex flex-col ${msg.isSystem ? 'items-center' : msg.sender === 'You' ? 'items-end' : 'items-start'}`}>
                {msg.isSystem ? (
                  <Badge variant="secondary" className="text-2.5 font-normal">{msg.text}</Badge>
                ) : (
                  <div className={`max-w-[85%] ${msg.sender === 'You' ? 'items-end' : 'items-start'}`}>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className={`text-xs font-semibold ${msg.isTeacher ? 'text-primary' : ''}`}>
                        {msg.sender} {msg.isTeacher && '(Teacher)'}
                      </span>
                      <span className="text-2.5 text-muted-foreground">{msg.time}</span>
                    </div>
                    <div className={`p-2.5 rounded-2xl text-sm ${
                      msg.sender === 'You' 
                        ? 'bg-primary text-primary-foreground rounded-tr-sm' 
                        : 'bg-muted rounded-tl-sm'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="p-3 border-t border-border/50 bg-background/50 shrink-0 pb-safe">
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <input 
                placeholder="Type a message..." 
                className="flex h-10 w-full rounded-full border border-input bg-card px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />
              <Button type="submit" size="icon" className="rounded-full h-10 w-10 shrink-0" disabled={!newMessage.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Bottom Controls */}
      <div className="h-20 sm:h-24 border-t border-border/50 bg-card/80 backdrop-blur-xl flex items-center justify-center gap-2 sm:gap-4 px-4 shrink-0 pb-safe z-30">
        <Button 
          variant={isMuted ? "destructive" : "secondary"} 
          size="icon" 
          className="h-12 w-12 sm:h-14 sm:w-14 rounded-full shadow-sm transition-all hover:scale-105"
          onClick={() => setIsMuted(!isMuted)}
        >
          {isMuted ? <MicOff className="h-5 w-5 sm:h-6 sm:w-6" /> : <Mic className="h-5 w-5 sm:h-6 sm:w-6" />}
        </Button>
        
        <Button 
          variant={isVideoOff ? "destructive" : "secondary"} 
          size="icon" 
          className="h-12 w-12 sm:h-14 sm:w-14 rounded-full shadow-sm transition-all hover:scale-105"
          onClick={() => setIsVideoOff(!isVideoOff)}
        >
          {isVideoOff ? <VideoOff className="h-5 w-5 sm:h-6 sm:w-6" /> : <Video className="h-5 w-5 sm:h-6 sm:w-6" />}
        </Button>
        
        <Button 
          variant={isHandRaised ? "default" : "secondary"} 
          size="icon" 
          className="h-12 w-12 sm:h-14 sm:w-14 rounded-full shadow-sm transition-all hover:scale-105 hidden sm:flex"
          onClick={() => setIsHandRaised(!isHandRaised)}
        >
          <Hand className="h-5 w-5 sm:h-6 sm:w-6" />
        </Button>

        <Button 
          variant="secondary" 
          size="icon" 
          className="h-12 w-12 sm:h-14 sm:w-14 rounded-full shadow-sm transition-all hover:scale-105 hidden md:flex"
        >
          <MonitorUp className="h-5 w-5 sm:h-6 sm:w-6" />
        </Button>

        <Button 
          variant={isChatOpen ? "default" : "secondary"} 
          size="icon" 
          className="h-12 w-12 sm:h-14 sm:w-14 rounded-full shadow-sm transition-all hover:scale-105 relative"
          onClick={() => setIsChatOpen(!isChatOpen)}
        >
          <MessageSquare className="h-5 w-5 sm:h-6 sm:w-6" />
          {!isChatOpen && (
            <span className="absolute top-0 right-0 h-3 w-3 bg-primary rounded-full border-2 border-background" />
          )}
        </Button>

        <div className="w-px h-8 bg-border/50 mx-1 sm:mx-2" />

        <Button 
          variant="destructive" 
          className="h-12 sm:h-14 px-6 sm:px-8 rounded-full font-bold shadow-lg hover:scale-105 transition-all text-sm sm:text-base"
          onClick={handleLeave}
        >
          <PhoneOff className="h-5 w-5 mr-2 hidden sm:block" />
          Leave
        </Button>
      </div>
    </div>
  );
}
