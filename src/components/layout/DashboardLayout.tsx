import { useState } from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';
import { UserRole } from '@/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Bell, Sun, Moon, Menu, Loader2 } from 'lucide-react';
import { useTheme } from '@/contexts/theme-provider';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';

interface DashboardLayoutProps {
  role?: UserRole; // Optional role override for dev/testing
}

export function DashboardLayout({ role }: DashboardLayoutProps) {
  const { user, userData, loading } = useAuth();
  const { theme, setTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const currentRole = (userData?.role as UserRole) || role || 'student';

  // Protect routes based on role
  if (role && currentRole !== role && currentRole !== 'admin') {
     return <Navigate to={`/dashboard/${currentRole}`} replace />;
  }

  return (
    <div className="min-h-screen bg-background/50 pb-16 lg:pb-0">
      <Sidebar 
        role={currentRole} 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
      />
      
      <div className="lg:pl-64 flex flex-col min-h-screen transition-all duration-300">
        <header className="h-16 lg:h-20 border-b border-border/50 glass-panel flex items-center justify-between px-4 lg:px-8 sticky top-0 z-10 backdrop-blur-xl">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon" 
              className="lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </Button>
            <h1 className="text-xl lg:text-2xl font-bold capitalize tracking-tight neon-text">
              {currentRole} Dashboard
            </h1>
          </div>
          
          <div className="flex items-center gap-3 lg:gap-6">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full hover:bg-primary/10 hover:text-primary transition-colors"
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>

            <Button variant="ghost" size="icon" className="relative rounded-full hover:bg-primary/10 hover:text-primary transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-primary rounded-full shadow-[0_0_5px_hsl(var(--primary))]" />
            </Button>
            
            <div className="flex items-center gap-4 border-l border-border/50 pl-4 lg:pl-6">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold leading-none">{userData?.displayName || user?.displayName || user?.email || 'User'}</p>
                <p className="text-xs text-muted-foreground capitalize mt-1">{currentRole}</p>
              </div>
              <Avatar className="h-8 w-8 lg:h-10 lg:w-10 ring-2 ring-primary/20 transition-all hover:ring-primary/50">
                <AvatarImage src={userData?.photoURL || user?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData?.displayName || user?.displayName || user?.uid}`} />
                <AvatarFallback>{(userData?.displayName || user?.displayName || user?.email || 'User').charAt(0) || 'U'}</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8 overflow-y-auto overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="h-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <BottomNav role={currentRole} />
    </div>
  );
}
