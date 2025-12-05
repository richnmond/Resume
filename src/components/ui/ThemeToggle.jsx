import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const ThemeToggle = ({ className = '' }) => {
  const [theme, setTheme] = useState('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    applyTheme(savedTheme);
  }, []);

  const applyTheme = (newTheme) => {
    const root = document.documentElement;
    if (newTheme === 'dark') {
      root.classList?.add('dark');
    } else {
      root.classList?.remove('dark');
    }
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    applyTheme(newTheme);
  };

  if (!mounted) {
    return (
      <div className="w-9 h-9 rounded-lg bg-muted animate-pulse" />
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className={`
        relative w-9 h-9 rounded-lg bg-muted hover:bg-muted/80 
        flex items-center justify-center transition-all duration-150
        hover:scale-105 active:scale-95 group
        ${className}
      `}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
    >
      <div className="relative w-5 h-5">
        {/* Sun Icon */}
        <div
          className={`absolute inset-0 transition-all duration-300 ${
            theme === 'light' ?'opacity-100 rotate-0 scale-100' :'opacity-0 rotate-90 scale-75'
          }`}
        >
          <Icon 
            name="Sun" 
            size={20} 
            color="var(--color-foreground)"
            strokeWidth={2}
          />
        </div>
        
        {/* Moon Icon */}
        <div
          className={`absolute inset-0 transition-all duration-300 ${
            theme === 'dark' ?'opacity-100 rotate-0 scale-100' :'opacity-0 -rotate-90 scale-75'
          }`}
        >
          <Icon 
            name="Moon" 
            size={20} 
            color="var(--color-foreground)"
            strokeWidth={2}
          />
        </div>
      </div>

      {/* Tooltip */}
      <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-popover text-popover-foreground text-xs rounded shadow-professional-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
        {theme === 'light' ? 'Dark mode' : 'Light mode'}
      </div>
    </button>
  );
};

export default ThemeToggle;