import React, { useState, useEffect } from 'react';
import { Menu, X, Home, User, Code, Briefcase, Mail, Palette } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface HeaderProps {
  onOpenThemeSelector: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenThemeSelector }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, currentTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '#home', label: 'Home', icon: Home },
    { href: '#about', label: 'About', icon: User },
    { href: '#skills', label: 'Skills', icon: Code },
    { href: '#projects', label: 'Projects', icon: Briefcase },
    { href: '#contact', label: 'Contact', icon: Mail },
  ];

  const getHeaderStyle = () => {
    if (currentTheme === 'hacker') {
      return scrolled ? theme.headerStyle : 'bg-black/60 backdrop-blur-sm border-b-2 border-green-500/30';
    }
    if (currentTheme === 'developer') {
      return scrolled ? theme.headerStyle : 'bg-slate-900/60 backdrop-blur-sm border-b border-slate-700/30';
    }
    return scrolled ? 'bg-white/90 backdrop-blur-sm shadow-lg' : 'bg-transparent';
  };

  const getTextColor = () => {
    if (currentTheme === 'hacker') return 'text-green-400';
    if (currentTheme === 'developer') return 'text-cyan-400';
    return 'text-gray-700';
  };

  const getHoverColor = () => {
    if (currentTheme === 'hacker') return 'hover:text-green-300';
    if (currentTheme === 'developer') return 'hover:text-cyan-300';
    return 'hover:text-blue-600';
  };

  const getLogoGradient = () => {
    if (currentTheme === 'hacker') return 'bg-gradient-to-r from-green-400 to-emerald-500';
    if (currentTheme === 'developer') return 'bg-gradient-to-r from-cyan-400 to-blue-500';
    return 'bg-gradient-to-r from-blue-600 to-cyan-600';
  };

  const getMobileMenuStyle = () => {
    if (currentTheme === 'hacker') {
      return 'bg-black/95 backdrop-blur-sm border-t-2 border-green-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]';
    }
    if (currentTheme === 'developer') {
      return 'bg-slate-900/95 backdrop-blur-sm border-t border-slate-700 shadow-2xl';
    }
    return 'bg-white/95 backdrop-blur-sm border-t shadow-lg';
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${getHeaderStyle()}`}>
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className={`text-2xl font-bold ${getLogoGradient()} bg-clip-text text-transparent`}>
            {currentTheme === 'hacker' ? '> GM_' : 'GM'}
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`${getTextColor()} ${getHoverColor()} transition-colors duration-300 font-medium`}
              >
                {currentTheme === 'hacker' ? `[${item.label}]` : item.label}
              </a>
            ))}
            <button
              onClick={onOpenThemeSelector}
              className={`p-2 rounded-lg ${getTextColor()} ${getHoverColor()} transition-all duration-300 ${
                currentTheme === 'hacker' ? 'border border-green-500' : ''
              }`}
              title="Change Theme"
            >
              <Palette size={20} />
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 ${getTextColor()} ${getHoverColor()} transition-colors duration-300`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className={`md:hidden absolute top-full left-0 right-0 ${getMobileMenuStyle()}`}>
            <div className="py-4 px-6 space-y-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center space-x-3 ${getTextColor()} ${getHoverColor()} transition-colors duration-300 py-2`}
                  >
                    <Icon size={18} />
                    <span>{currentTheme === 'hacker' ? `[${item.label}]` : item.label}</span>
                  </a>
                );
              })}
              <button
                onClick={() => {
                  onOpenThemeSelector();
                  setIsOpen(false);
                }}
                className={`flex items-center space-x-3 ${getTextColor()} ${getHoverColor()} transition-colors duration-300 py-2 w-full`}
              >
                <Palette size={18} />
                <span>Change Theme</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;