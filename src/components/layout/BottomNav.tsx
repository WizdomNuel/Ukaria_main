import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { UserRole } from '@/types';
import {
  LayoutDashboard,
  BookOpen,
  Video,
  User,
  MessageSquare,
  Users,
  BarChart,
  Settings
} from 'lucide-react';
import { motion } from 'framer-motion';

interface BottomNavProps {
  role: UserRole;
}

export function BottomNav({ role }: BottomNavProps) {
  const location = useLocation();

  const links = {
    student: [
      { href: '/dashboard/student', label: 'Home', icon: LayoutDashboard },
      { href: '/dashboard/student/courses', label: 'Courses', icon: BookOpen },
      { href: '/dashboard/student/live-classes', label: 'Live', icon: Video },
      { href: '/dashboard/student/profile', label: 'Profile', icon: User },
    ],
    teacher: [
      { href: '/dashboard/teacher', label: 'Home', icon: LayoutDashboard },
      { href: '/dashboard/teacher/courses', label: 'Courses', icon: BookOpen },
      { href: '/dashboard/teacher/live-classes', label: 'Live', icon: Video },
      { href: '/dashboard/teacher/analytics', label: 'Stats', icon: BarChart },
    ],
    admin: [
      { href: '/dashboard/admin', label: 'Home', icon: LayoutDashboard },
      { href: '/dashboard/admin/teachers', label: 'Teachers', icon: Users },
      { href: '/dashboard/admin/courses', label: 'Courses', icon: BookOpen },
      { href: '/dashboard/admin/students', label: 'Students', icon: Users },
    ],
    parent: [
      { href: '/dashboard/parent', label: 'Home', icon: LayoutDashboard },
      { href: '/dashboard/parent/children', label: 'Children', icon: Users },
      { href: '/dashboard/parent/progress', label: 'Progress', icon: BarChart },
      { href: '/dashboard/parent/messages', label: 'Messages', icon: MessageSquare },
    ],
  };

  const currentLinks = links[role] || [];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 glass-panel border-t border-border/50 bg-background/80 backdrop-blur-xl pb-safe">
      <nav className="flex items-center justify-around px-2 h-16">
        {currentLinks.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.href;
          
          return (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "relative flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors",
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="bottomNavIndicator"
                  className="absolute top-0 w-8 h-1 bg-primary rounded-b-full"
                  initial={false}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
              <Icon className={cn("h-5 w-5", isActive && "fill-primary/20")} />
              <span className="text-2.5 font-medium">{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
