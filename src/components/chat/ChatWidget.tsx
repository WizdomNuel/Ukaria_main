import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User, Sparkles, BookOpen, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Suggestion {
  title: string;
  type: 'lesson' | 'quiz';
  link: string;
}

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  suggestions?: Suggestion[];
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hi there! I am your Ukaria AI Tutor. How can I help you with your studies today?',
      sender: 'ai',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [points, setPoints] = useState(0);
  const [showBadge, setShowBadge] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim()) return;

    const newUserMsg: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setInputValue('');
    setIsTyping(true);

    try {
      // Attempt to connect to the backend endpoint
      const response = await fetch('/ai/tutor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: newUserMsg.text }),
      });

      if (!response.ok) {
        throw new Error('Backend not available');
      }

      const data = await response.json();
      
      const newAiMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: data.answer || 'I found some information that might help.',
        sender: 'ai',
        suggestions: data.suggestions,
      };
      
      setMessages((prev) => [...prev, newAiMsg]);
    } catch (error) {
      // Fallback mock response if backend is not available
      setTimeout(() => {
        const mockAiMsg: Message = {
          id: (Date.now() + 1).toString(),
          text: "That's a great question! Based on your current progress, I recommend reviewing the latest module. Here are some resources that can help you understand this topic better.",
          sender: 'ai',
          suggestions: [
            { title: 'Understanding Core Concepts', type: 'lesson', link: '#' },
            { title: 'Practice Quiz: Fundamentals', type: 'quiz', link: '#' },
          ],
        };
        setMessages((prev) => [...prev, mockAiMsg]);
        setIsTyping(false);
        
        // Award points for using the AI tutor
        setPoints((prev) => prev + 10);
        setShowBadge(true);
        setTimeout(() => setShowBadge(false), 3000);
      }, 1500);
      return;
    }
    
    setIsTyping(false);
    // Award points for using the AI tutor
    setPoints((prev) => prev + 10);
    setShowBadge(true);
    setTimeout(() => setShowBadge(false), 3000);
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
        <AnimatePresence>
          {showBadge && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.8 }}
              className="bg-primary text-primary-foreground px-4 py-2 rounded-full shadow-[0_0_15px_hsl(var(--primary))] flex items-center gap-2 font-bold"
            >
              <Award className="h-5 w-5 text-yellow-300" />
              +10 AI Tutor Points!
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {!isOpen && (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(true)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full p-4 shadow-[0_0_15px_hsl(var(--primary))] flex items-center justify-center transition-colors"
            >
              <MessageCircle className="h-8 w-8" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-95 sm:w-100 h-150 max-h-[80vh] flex flex-col shadow-2xl rounded-2xl overflow-hidden border border-primary/20 bg-background"
          >
            {/* Header */}
            <div className="bg-primary text-primary-foreground p-4 flex justify-between items-center shadow-md z-10">
              <div className="flex items-center gap-3">
                <div className="bg-background/20 p-2 rounded-full">
                  <Bot className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg leading-tight">AI Tutor</h3>
                  <p className="text-primary-foreground/80 text-xs flex items-center gap-1">
                    <Sparkles className="h-3 w-3" /> Ukaria Assistant
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {points > 0 && (
                  <Badge variant="secondary" className="bg-background text-primary hover:bg-background/90 font-bold">
                    {points} pts
                  </Badge>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-background/20 p-1 rounded-full transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 bg-muted/30 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-2 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${msg.sender === 'user' ? 'bg-primary/20 text-primary' : 'bg-primary text-primary-foreground'}`}>
                      {msg.sender === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </div>
                    <div className={`flex flex-col gap-2 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                      <div
                        className={`p-3 rounded-2xl text-sm shadow-sm ${
                          msg.sender === 'user'
                            ? 'bg-primary text-primary-foreground rounded-tr-sm'
                            : 'bg-card text-card-foreground border border-border rounded-tl-sm'
                        }`}
                      >
                        {msg.text}
                      </div>
                      
                      {/* Suggestions */}
                      {msg.suggestions && msg.suggestions.length > 0 && (
                        <div className="flex flex-col gap-2 w-full mt-1">
                          {msg.suggestions.map((suggestion, idx) => (
                            <a
                              key={idx}
                              href={suggestion.link}
                              className="flex items-center gap-3 p-3 bg-card border border-primary/20 rounded-xl hover:border-primary/50 hover:shadow-[0_0_10px_hsl(var(--primary))] transition-all group text-left"
                            >
                              <div className={`p-2 rounded-lg ${suggestion.type === 'lesson' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'}`}>
                                {suggestion.type === 'lesson' ? <BookOpen className="h-4 w-4" /> : <Award className="h-4 w-4" />}
                              </div>
                              <div className="flex-1">
                                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-0.5">
                                  Suggested {suggestion.type}
                                </p>
                                <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1">
                                  {suggestion.title}
                                </p>
                              </div>
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex gap-2 max-w-[80%]">
                    <div className="shrink-0 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div className="bg-card border border-border p-4 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-1">
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                        className="h-2 w-2 bg-primary/70 rounded-full"
                      />
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                        className="h-2 w-2 bg-primary/70 rounded-full"
                      />
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                        className="h-2 w-2 bg-primary/70 rounded-full"
                      />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-card border-t border-border">
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask a question..."
                  className="flex-1 rounded-full border-input focus-visible:ring-primary bg-background text-foreground"
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={!inputValue.trim() || isTyping}
                  className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shrink-0 shadow-[0_0_10px_hsl(var(--primary))]"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
              <div className="text-center mt-2">
                <p className="text-2.5 text-muted-foreground">AI Tutor can make mistakes. Verify important info.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
