import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ThemeSelector from './components/ThemeSelector';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { ThemeType } from './types/theme';

function AppContent() {
  const { isFirstVisit, markVisited, currentTheme, setTheme } = useTheme();
  const [showThemeSelector, setShowThemeSelector] = useState(false);

  useEffect(() => {
    if (isFirstVisit) {
      setShowThemeSelector(true);
    }
  }, [isFirstVisit]);

  const handleThemeSelect = (theme: ThemeType) => {
    setTheme(theme);
    markVisited();
  };

  const handleCloseSelector = () => {
    setShowThemeSelector(false);
    if (isFirstVisit) {
      markVisited();
    }
  };

  return (
    <div className="min-h-screen transition-colors duration-300">
      <Header onOpenThemeSelector={() => setShowThemeSelector(true)} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <ThemeSelector
        isOpen={showThemeSelector}
        onClose={handleCloseSelector}
        onSelectTheme={handleThemeSelect}
        currentTheme={currentTheme}
      />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;