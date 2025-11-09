import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ThemeType, themes, Theme } from '../types/theme';

interface ThemeContextType {
  currentTheme: ThemeType;
  theme: Theme;
  setTheme: (theme: ThemeType) => void;
  isFirstVisit: boolean;
  markVisited: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState<ThemeType>(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return (saved as ThemeType) || 'professional';
  });

  const [isFirstVisit, setIsFirstVisit] = useState(() => {
    return !localStorage.getItem('portfolio-visited');
  });

  const setTheme = (newTheme: ThemeType) => {
    setCurrentTheme(newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
  };

  const markVisited = () => {
    setIsFirstVisit(false);
    localStorage.setItem('portfolio-visited', 'true');
  };

  useEffect(() => {
    const root = document.documentElement;
    const theme = themes[currentTheme];

    root.style.setProperty('--color-primary', theme.colors.primary);
    root.style.setProperty('--color-secondary', theme.colors.secondary);
    root.style.setProperty('--color-accent', theme.colors.accent);
    root.style.setProperty('--color-background', theme.colors.background);
    root.style.setProperty('--color-surface', theme.colors.surface);
    root.style.setProperty('--color-text', theme.colors.text);
    root.style.setProperty('--color-text-secondary', theme.colors.textSecondary);
    root.style.setProperty('--color-border', theme.colors.border);
    root.style.setProperty('--color-card-bg', theme.colors.cardBg);
    root.style.setProperty('--font-family', theme.fontFamily);

    document.body.style.backgroundColor = theme.colors.background;
    document.body.style.color = theme.colors.text;
  }, [currentTheme]);

  return (
    <ThemeContext.Provider value={{ currentTheme, theme: themes[currentTheme], setTheme, isFirstVisit, markVisited }}>
      {children}
    </ThemeContext.Provider>
  );
};
