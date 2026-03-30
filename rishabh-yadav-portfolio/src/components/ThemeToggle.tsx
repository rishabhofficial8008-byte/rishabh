import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'motion/react';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const checkTheme = () => {
      const isDarkTheme = document.documentElement.classList.contains('dark-theme');
      setIsDark(isDarkTheme);
      console.log('Theme check:', isDarkTheme ? 'dark' : 'light');
    };

    // Initial setup
    try {
      const savedTheme = localStorage.getItem('theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      
      console.log('Initial theme setup. Saved:', savedTheme, 'Prefers dark:', prefersDark);

      if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.documentElement.classList.add('dark-theme');
      } else {
        document.documentElement.classList.remove('dark-theme');
      }
    } catch (e) {
      console.error('Error accessing localStorage:', e);
    }
    
    checkTheme();

    // Listen for custom theme change events from other instances
    const handleThemeChange = () => {
      console.log('Theme change event received');
      checkTheme();
    };

    window.addEventListener('theme-change', handleThemeChange);

    // Also keep MutationObserver as a fallback for external changes
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.attributeName === 'class') {
          checkTheme();
          break;
        }
      }
    });

    observer.observe(document.documentElement, { attributes: true });

    return () => {
      window.removeEventListener('theme-change', handleThemeChange);
      observer.disconnect();
    };
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const currentlyDark = root.classList.contains('dark-theme');
    const willBeDark = !currentlyDark;
    
    console.log('Toggling theme. Current:', currentlyDark, 'Next:', willBeDark);

    if (willBeDark) {
      root.classList.add('dark-theme');
      try {
        localStorage.setItem('theme', 'dark');
      } catch (e) {
        console.error('Error saving to localStorage:', e);
      }
    } else {
      root.classList.remove('dark-theme');
      try {
        localStorage.setItem('theme', 'light');
      } catch (e) {
        console.error('Error saving to localStorage:', e);
      }
    }

    // Dispatch custom event to notify other instances
    window.dispatchEvent(new Event('theme-change'));
  };

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className="p-2 rounded-full bg-accent/10 text-accent hover:bg-accent/20 transition-colors flex items-center justify-center cursor-pointer"
      aria-label="Toggle Theme"
    >
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
    </motion.button>
  );
}
