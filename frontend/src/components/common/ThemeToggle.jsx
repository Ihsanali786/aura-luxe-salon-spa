import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useSystem } from '../../context/SystemContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useSystem();

  return (
    <button
      onClick={toggleTheme}
      className="relative p-2.5 rounded-full glass-panel hover:border-gold-400 transition-all duration-300 text-gold-400 group"
      title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
      aria-label="Toggle Theme"
    >
      {theme === 'dark' ? (
        <Sun className="w-4 h-4 transition-transform duration-500 group-hover:rotate-90" />
      ) : (
        <Moon className="w-4 h-4 transition-transform duration-500 group-hover:-rotate-12" />
      )}
    </button>
  );
}
