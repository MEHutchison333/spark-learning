'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export type ColorTheme = 'purple' | 'blue' | 'indigo' | 'pink' | 'teal';

interface ThemeContextType {
  primaryColor: ColorTheme;
  setPrimaryColor: (color: ColorTheme) => void;
  colorClasses: {
    gradient: string;
    light: string;
    main: string;
    dark: string;
  };
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const colorThemes = {
  purple: {
    gradient: 'from-purple-600 to-purple-800',
    light: 'bg-purple-100',
    main: 'text-purple-600',
    dark: 'bg-purple-700',
  },
  blue: {
    gradient: 'from-blue-600 to-blue-800',
    light: 'bg-blue-100',
    main: 'text-blue-600',
    dark: 'bg-blue-700',
  },
  indigo: {
    gradient: 'from-indigo-600 to-indigo-800',
    light: 'bg-indigo-100',
    main: 'text-indigo-600',
    dark: 'bg-indigo-700',
  },
  pink: {
    gradient: 'from-pink-600 to-pink-800',
    light: 'bg-pink-100',
    main: 'text-pink-600',
    dark: 'bg-pink-700',
  },
  teal: {
    gradient: 'from-teal-600 to-teal-800',
    light: 'bg-teal-100',
    main: 'text-teal-600',
    dark: 'bg-teal-700',
  },
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [primaryColor, setPrimaryColor] = useState<ColorTheme>('purple');

  const colorClasses = colorThemes[primaryColor];

  return (
    <ThemeContext.Provider value={{ primaryColor, setPrimaryColor, colorClasses }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
