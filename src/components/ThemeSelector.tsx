import React, { useState } from 'react';
import { X, Briefcase, Code2, Terminal, Sparkles, Zap } from 'lucide-react';
import { ThemeType, themes } from '../types/theme';

interface ThemeSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTheme: (theme: ThemeType) => void;
  currentTheme: ThemeType;
}

const ThemeSelector: React.FC<ThemeSelectorProps> = ({ isOpen, onClose, onSelectTheme, currentTheme }) => {
  const [hoveredTheme, setHoveredTheme] = useState<ThemeType | null>(null);

  if (!isOpen) return null;

  const themeIcons = {
    professional: Briefcase,
    developer: Code2,
    hacker: Terminal
  };

  const themeDescriptions = {
    professional: {
      tagline: "For the boardroom",
      features: ["Clean & Minimal", "Corporate Ready", "Timeless Design"],
      personality: "Sophisticated"
    },
    developer: {
      tagline: "For the code",
      features: ["Dark Mode Pro", "Smooth Animations", "Modern Stack"],
      personality: "Innovative"
    },
    hacker: {
      tagline: "For the underground",
      features: ["Neon Glow", "Terminal Vibes", "Cyberpunk"],
      personality: "Rebellious"
    }
  };

  const handleThemeSelect = (themeId: ThemeType) => {
    onSelectTheme(themeId);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div
        className="absolute inset-0 bg-black/90 backdrop-blur-md"
        onClick={onClose}
      ></div>

      <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl shadow-2xl max-w-6xl w-full max-h-[95vh] overflow-y-auto border border-slate-700">
        <div className="sticky top-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700 p-8 flex items-center justify-between backdrop-blur-xl z-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="text-cyan-400 animate-pulse" size={28} />
              <h2 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Choose Your Vibe
              </h2>
            </div>
            <p className="text-slate-400 text-lg">Select the experience that matches your style</p>
          </div>
          <button
            onClick={onClose}
            className="p-3 hover:bg-slate-700/50 rounded-xl transition-all duration-300 group"
          >
            <X size={28} className="text-slate-400 group-hover:text-white group-hover:rotate-90 transition-all duration-300" />
          </button>
        </div>

        <div className="p-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {(Object.keys(themes) as ThemeType[]).map((themeId, index) => {
              const theme = themes[themeId];
              const Icon = themeIcons[themeId];
              const desc = themeDescriptions[themeId];
              const isSelected = currentTheme === themeId;
              const isHovered = hoveredTheme === themeId;

              return (
                <button
                  key={themeId}
                  onClick={() => handleThemeSelect(themeId)}
                  onMouseEnter={() => setHoveredTheme(themeId)}
                  onMouseLeave={() => setHoveredTheme(null)}
                  className={`relative p-8 rounded-2xl border-2 transition-all duration-500 text-left group overflow-hidden ${
                    isSelected
                      ? 'border-cyan-500 shadow-[0_0_30px_rgba(6,182,212,0.5)] scale-105'
                      : 'border-slate-700 hover:border-slate-600 hover:scale-105'
                  }`}
                  style={{
                    animationDelay: `${index * 150}ms`,
                    background: isHovered
                      ? `linear-gradient(135deg, ${theme.colors.background} 0%, ${theme.colors.surface} 100%)`
                      : theme.colors.background
                  }}
                >
                  {isSelected && (
                    <div className="absolute -top-1 -right-1">
                      <div className="relative">
                        <div className="w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center animate-pulse">
                          <Zap size={20} className="text-white" fill="white" />
                        </div>
                        <div className="absolute inset-0 w-12 h-12 bg-cyan-500 rounded-full animate-ping opacity-75"></div>
                      </div>
                    </div>
                  )}

                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-0" style={{ background: theme.colors.gradient, opacity: 0.1 }}></div>
                  </div>

                  <div className="relative">
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className="p-4 rounded-xl text-white transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300"
                        style={{ background: theme.colors.gradient }}
                      >
                        <Icon size={32} />
                      </div>
                      <div className="text-right">
                        <div
                          className="text-xs font-bold uppercase tracking-wider mb-1"
                          style={{ color: theme.colors.accent }}
                        >
                          {desc.personality}
                        </div>
                        <div className="text-xs text-slate-500">{desc.tagline}</div>
                      </div>
                    </div>

                    <h3
                      className="text-2xl font-bold mb-2"
                      style={{ color: theme.colors.text }}
                    >
                      {theme.name}
                    </h3>
                    <p
                      className="text-sm mb-6 leading-relaxed"
                      style={{ color: theme.colors.textSecondary }}
                    >
                      {theme.description}
                    </p>

                    <div className="space-y-3 mb-6">
                      {desc.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 transform group-hover:translate-x-2 transition-transform duration-300"
                          style={{ transitionDelay: `${idx * 50}ms` }}
                        >
                          <div
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: theme.colors.accent }}
                          ></div>
                          <span
                            className="text-sm font-medium"
                            style={{ color: theme.colors.text }}
                          >
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="border-t pt-4" style={{ borderColor: theme.colors.border }}>
                      <p className="text-xs text-slate-600 mb-3">Color Preview:</p>
                      <div className="flex items-center gap-2">
                        <div
                          className="w-10 h-10 rounded-lg border-2 border-white/20 shadow-lg transform group-hover:scale-110 transition-transform duration-300"
                          style={{ backgroundColor: theme.colors.primary }}
                        ></div>
                        <div
                          className="w-10 h-10 rounded-lg border-2 border-white/20 shadow-lg transform group-hover:scale-110 transition-transform duration-300"
                          style={{ backgroundColor: theme.colors.accent, transitionDelay: '50ms' }}
                        ></div>
                        <div
                          className="w-10 h-10 rounded-lg border-2 border-white/20 shadow-lg transform group-hover:scale-110 transition-transform duration-300"
                          style={{ backgroundColor: theme.colors.secondary, transitionDelay: '100ms' }}
                        ></div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <div
                        className={`py-3 px-4 rounded-lg text-center font-semibold text-sm transition-all duration-300 ${
                          isSelected
                            ? 'bg-cyan-500 text-white'
                            : 'bg-slate-700/50 text-slate-400 group-hover:bg-slate-700 group-hover:text-white'
                        }`}
                      >
                        {isSelected ? 'Currently Active ✓' : 'Select Theme'}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <p className="text-slate-500 text-sm">
              You can change your theme anytime using the palette icon in the header
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeSelector;
