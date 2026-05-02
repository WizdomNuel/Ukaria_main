import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTheme } from '@/contexts/theme-provider';
import { Logo } from '@/components/ui/logo';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-background/80 backdrop-blur-md border-b shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <Logo className="h-10" />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {['Courses', 'Teachers', 'Become a Teacher'].map((item) => (
            <Link 
              key={item}
              to={item === 'Become a Teacher' ? '/become-teacher' : `/${item.toLowerCase().replace(/ /g, '-')}`} 
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {item}
            </Link>
          ))}
          <div className="flex items-center gap-4 border-l pl-6 ml-2">
            <Link to="/dashboard/student" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Student
            </Link>
            <Link to="/dashboard/teacher" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Teacher
            </Link>
            <Link to="/dashboard/parent" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Parent
            </Link>
            <Link to="/dashboard/admin" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Admin
            </Link>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full"
          >
            <Sun className="h-4.8 w-4.8 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4.8 w-4.8 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
          
          <Link to="/login">
            <Button variant="ghost">Log in</Button>
          </Link>
          <Link to="/register">
            <Button className="font-semibold rounded-full px-6">
              Get Started
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-4 md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full"
          >
            <Sun className="h-4.8 w-4.8 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4.8 w-4.8 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
          
          <button
            className="p-2 text-foreground hover:text-primary transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden fixed top-20 left-0 right-0 bottom-0 bg-background border-t p-4 space-y-4 animate-in slide-in-from-top-5 z-40 overflow-y-auto">
          {['Courses', 'Teachers', 'Become a Teacher'].map((item) => (
            <Link
              key={item}
              to={item === 'Become a Teacher' ? '/become-teacher' : `/${item.toLowerCase().replace(/ /g, '-')}`}
              className="block text-lg font-medium p-3 hover:bg-muted rounded-lg hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </Link>
          ))}
          <div className="pt-2 pb-2 border-t border-b border-border/50 my-2">
            <p className="px-3 py-2 text-sm font-semibold text-muted-foreground uppercase tracking-wider">Dashboards</p>
            <Link to="/dashboard/student" className="block text-lg font-medium p-3 hover:bg-muted rounded-lg hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>Student Dashboard</Link>
            <Link to="/dashboard/teacher" className="block text-lg font-medium p-3 hover:bg-muted rounded-lg hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>Teacher Dashboard</Link>
            <Link to="/dashboard/parent" className="block text-lg font-medium p-3 hover:bg-muted rounded-lg hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>Parent Dashboard</Link>
            <Link to="/dashboard/admin" className="block text-lg font-medium p-3 hover:bg-muted rounded-lg hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>Admin Dashboard</Link>
          </div>
          <div className="pt-4 flex flex-col gap-3">
            <Link to="/login" onClick={() => setIsMenuOpen(false)}>
              <Button variant="outline" className="w-full h-12 text-base">
                Log in
              </Button>
            </Link>
            <Link to="/register" onClick={() => setIsMenuOpen(false)}>
              <Button className="w-full h-12 text-base font-bold">Sign up</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
