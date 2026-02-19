import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('mehrum');

  const toggleTheme = () => {
    setTheme(prev => prev === 'mehrum' ? 'gold' : 'mehrum');
  };

  const themeColors = {
    mehrum: {
      primary: '#0ABAB5',
      secondary: '#81D8D0',
      dark: '#058A86',
      light: '#B5F1EE',
      bg: '#F0FFFE',
      text: '#1A1A1A',
      bgGradient: 'from-mehrum-light to-white'
    },
    gold: {
      primary: '#6B1B3D',
      secondary: '#8B2952',
      dark: '#4A1229',
      light: '#D4A5BA',
      bg: '#F0FFFE',              // Mehrum background color
      text: '#1A1A1A',
      accent: '#B8942C',
      bgGradient: 'from-mehrum-light to-white'  // Mehrum gradient
    }
  };

  const currentTheme = themeColors[theme];

  useEffect(() => {
    document.documentElement.style.setProperty('--theme-primary', currentTheme.primary);
    document.documentElement.style.setProperty('--theme-bg', currentTheme.bg);
  }, [theme, currentTheme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colors: currentTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
