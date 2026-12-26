import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

const safeStartViewTransition = (callback: () => void) => {
  if (!document.startViewTransition) {
    callback();
    return;
  }
  try {
    const transition = document.startViewTransition(callback);
    transition.ready.catch(() => {});
    transition.finished.catch(() => {});
  } catch {
    callback();
  }
};

export function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    safeStartViewTransition(() => {
      flushSync(() => {
        setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
      });
    });
  };

  return { theme, toggleTheme };
}
