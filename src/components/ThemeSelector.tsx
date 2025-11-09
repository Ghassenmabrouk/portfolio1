import React from 'react';
import { X, Briefcase, Code2, Terminal } from 'lucide-react';
import { ThemeType, themes } from '../types/theme';

interface ThemeSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTheme: (theme: ThemeType) => void;
  currentTheme: ThemeType;
}

const ThemeSelector: React.FC<ThemeSelectorProps> = ({ isOpen, onClose, onSelectTheme, currentTheme }) => {
  if (!isOpen) return null;

  const themeIcons = {
    professional: Briefcase,
    developer: Code2,
    hacker: Terminal
  };

  const handleThemeSelect = (themeId: ThemeType) => {
    onSelectTheme(themeId);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Choose Your Experience</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Select the theme that matches your vibe</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X size={24} className="text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        <div className="p-6 grid md:grid-cols-3 gap-6">
          {(Object.keys(themes) as ThemeType[]).map((themeId) => {
            const theme = themes[themeId];
            const Icon = themeIcons[themeId];
            const isSelected = currentTheme === themeId;

            return (
              <button
                key={themeId}
                onClick={() => handleThemeSelect(themeId)}
                className={`relative p-6 rounded-xl border-2 transition-all duration-300 text-left hover:scale-105 ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-3 right-3 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}

                <div className="mb-4">
                  <div
                    className="w-16 h-16 rounded-lg flex items-center justify-center mb-4"
                    style={{ background: theme.colors.gradient }}
                  >
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{theme.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{theme.description}</p>
                </div>

                <div className="space-y-3 mt-6">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-full border-2 border-white shadow-md"
                      style={{ backgroundColor: theme.colors.primary }}
                    ></div>
                    <div
                      className="w-8 h-8 rounded-full border-2 border-white shadow-md"
                      style={{ backgroundColor: theme.colors.accent }}
                    ></div>
                    <div
                      className="w-8 h-8 rounded-full border-2 border-white shadow-md"
                      style={{ backgroundColor: theme.colors.text }}
                    ></div>
                  </div>

                  <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-xs text-gray-500 dark:text-gray-500 mb-2">Preview:</p>
                    <div
                      className={`p-3 ${theme.cardStyle}`}
                      style={{
                        backgroundColor: theme.colors.surface,
                        borderColor: theme.colors.border
                      }}
                    >
                      <div className="h-2 rounded" style={{ background: theme.colors.gradient, width: '70%' }}></div>
                      <div className="h-2 rounded mt-2" style={{ backgroundColor: theme.colors.textSecondary, width: '50%' }}></div>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ThemeSelector;
