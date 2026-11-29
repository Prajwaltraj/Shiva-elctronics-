import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const ThemeToggle: React.FC<{ className?: string }> = ({ className }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    // Check saved preference or system preference
    const savedTheme = localStorage.getItem('shivas-theme') as 'light' | 'dark' | null;
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    setTheme(initialTheme);
    
    if (initialTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('shivas-theme', nextTheme);

    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleTheme}
      className={`h-8 w-8 p-0 rounded-full border-border/80 bg-background/80 hover:bg-muted/80 text-foreground transition-all duration-300 relative overflow-hidden ${className || ''}`}
      aria-label={theme === 'dark' ? 'Switch to Day Mode' : 'Switch to Night Mode'}
      title={theme === 'dark' ? 'Switch to Day Mode (Light)' : 'Switch to Night Mode (Dark)'}
    >
      <Sun
        className={`h-4 w-4 text-amber-500 transition-transform duration-300 absolute ${
          theme === 'dark' ? 'scale-100 rotate-0' : 'scale-0 -rotate-90'
        }`}
      />
      <Moon
        className={`h-4 w-4 text-slate-700 dark:text-slate-300 transition-transform duration-300 absolute ${
          theme === 'light' ? 'scale-100 rotate-0' : 'scale-0 rotate-90'
        }`}
      />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
};
