import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Send, MoreVertical, Phone, Video, Info } from 'lucide-react';
import { toast } from 'sonner';

const CONTACTS = [
  {
    id: 1,
    name: 'Mr. Chidi',
    role: 'Teacher - Advanced Math',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Chidi',
    lastMessage: 'Don\'t forget the assignment due tomorrow.',
    time: '10:30 AM',
    unread: 2,
    online: true,
  },
  {
    id: 2,
    name: 'Mrs. Okafor',
    role: 'Teacher - Biology',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Okafor',
    lastMessage: 'Great job on the lab report!',
    time: 'Yesterday',
    unread: 0,
    online: false,
  },
  {
    id: 3,
    name: 'Study Group A',
    role: 'Group Chat',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=SGA',
    lastMessage: 'Sarah: I found a good resource for the project.',
    time: 'Tuesday',
    unread: 5,
    online: true,
  },
];

const MESSAGES = [
  { id: 1, senderId: 1, text: 'Hello Chioma, how are you progressing with the algebra worksheet?', time: '10:00 AM', isMe: false },
  { id: 2, senderId: 'me', text: 'Hi Mr. Chidi! I\'m doing well. I\'m stuck on question 5 though.', time: '10:15 AM', isMe: true },
  { id: 3, senderId: 1, text: 'Ah, question 5. Remember to factor out the common terms first.', time: '10:20 AM', isMe: false },
  { id: 4, senderId: 'me', text: 'Oh I see it now! Thank you.', time: '10:25 AM', isMe: true },
  { id: 5, senderId: 1, text: 'You\'re welcome. Don\'t forget the assignment due tomorrow.', time: '10:30 AM', isMe: false },
];

export function StudentMessages() {
  const [activeContact, setActiveContact] = useState(CONTACTS[0]);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredContacts = CONTACTS.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col lg:flex-row gap-6">
      {/* Contacts Sidebar */}
      <Card className="w-full lg:w-80 flex flex-col h-full overflow-hidden shrink-0 border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="p-4 border-b border-border/50">
          <h2 className="text-xl font-bold mb-4">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search messages..." 
              className="pl-9 bg-background/50"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {filteredContacts.map((contact) => (
            <button
              key={contact.id}
              onClick={() => setActiveContact(contact)}
              className={`w-full flex items-start gap-3 p-3 rounded-lg transition-colors text-left ${
                activeContact.id === contact.id 
                  ? 'bg-primary/10 hover:bg-primary/15' 
                  : 'hover:bg-muted'
              }`}
            >
              <div className="relative">
                <Avatar className="h-10 w-10 border border-border/50">
                  <AvatarImage src={contact.avatar} />
                  <AvatarFallback>{contact.name.substring(0, 2)}</AvatarFallback>
                </Avatar>
                {contact.online && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-0.5">
                  <span className="font-semibold text-sm truncate pr-2">{contact.name}</span>
                  <span className="text-2.5 text-muted-foreground whitespace-nowrap">{contact.time}</span>
                </div>
                <div className="flex justify-between items-center gap-2">
                  <p className="text-xs text-muted-foreground truncate">{contact.lastMessage}</p>
                  {contact.unread > 0 && (
                    <Badge variant="default" className="h-5 min-w-5 flex items-center justify-center rounded-full px-1 text-2.5">
                      {contact.unread}
                    </Badge>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </Card>

      {/* Chat Area */}
      <Card className="flex-1 flex flex-col h-full overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm">
        {/* Chat Header */}
        <div className="h-16 border-b border-border/50 flex items-center justify-between px-4 shrink-0 bg-background/50">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 border border-border/50">
              <AvatarImage src={activeContact.avatar} />
              <AvatarFallback>{activeContact.name.substring(0, 2)}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-sm">{activeContact.name}</h3>
              <p className="text-xs text-muted-foreground">{activeContact.role}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <Button variant="ghost" size="icon" className="hidden sm:flex rounded-full text-muted-foreground hover:text-foreground" onClick={() => toast.success('Starting voice call...')}>
              <Phone className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden sm:flex rounded-full text-muted-foreground hover:text-foreground" onClick={() => toast.success('Starting video call...')}>
              <Video className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-foreground" onClick={() => toast.success('Viewing contact info...')}>
              <Info className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-foreground" onClick={() => toast.success('Opening options...')}>
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {MESSAGES.map((msg, i) => (
            <motion.div 
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'}`}
            >
              <div className={`max-w-[85%] sm:max-w-[75%] ${msg.isMe ? 'items-end' : 'items-start'}`}>
                <div className="flex items-baseline gap-2 mb-1 px-1">
                  <span className="text-xs font-medium text-muted-foreground">
                    {msg.isMe ? 'You' : activeContact.name}
                  </span>
                  <span className="text-2.5 text-muted-foreground/70">{msg.time}</span>
                </div>
                <div className={`p-3 text-sm shadow-sm ${
                  msg.isMe 
                    ? 'bg-primary text-primary-foreground rounded-2xl rounded-tr-sm' 
                    : 'bg-muted rounded-2xl rounded-tl-sm'
                }`}>
                  {msg.text}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-border/50 bg-background/50 shrink-0">
          <form 
            onSubmit={(e) => { 
              e.preventDefault(); 
              if (newMessage.trim()) {
                toast.success('Message sent!');
                setNewMessage(''); 
              }
            }} 
            className="flex gap-2 items-center"
          >
            <Input 
              placeholder="Type your message..." 
              className="flex-1 rounded-full bg-background border-border/50 h-12 px-4"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
            />
            <Button 
              type="submit" 
              size="icon" 
              className="rounded-full h-12 w-12 shrink-0 shadow-sm transition-transform hover:scale-105" 
              disabled={!newMessage.trim()}
            >
              <Send className="h-5 w-5" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
