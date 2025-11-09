import { ThemeType } from '../types/theme';

export const getThemeStyles = (currentTheme: ThemeType) => {
  const isHacker = currentTheme === 'hacker';
  const isDeveloper = currentTheme === 'developer';
  const isProfessional = currentTheme === 'professional';

  return {
    sectionBg: isHacker ? 'bg-black' : isDeveloper ? 'bg-slate-900' : 'bg-white',
    cardBg: isHacker ? 'bg-black border-2 border-green-500' : isDeveloper ? 'bg-slate-800' : 'bg-white',
    cardShadow: isHacker
      ? 'shadow-[0_0_15px_rgba(16,185,129,0.3)]'
      : isDeveloper
      ? 'shadow-2xl'
      : 'shadow-lg',
    cardHoverShadow: isHacker
      ? 'hover:shadow-[0_0_25px_rgba(16,185,129,0.5)]'
      : isDeveloper
      ? 'hover:shadow-3xl'
      : 'hover:shadow-2xl',
    titleGradient: isHacker
      ? 'bg-gradient-to-r from-green-400 to-emerald-500'
      : isDeveloper
      ? 'bg-gradient-to-r from-cyan-400 to-blue-500'
      : 'bg-gradient-to-r from-blue-600 to-cyan-600',
    textPrimary: isHacker ? 'text-green-400' : isDeveloper ? 'text-slate-100' : 'text-gray-800',
    textSecondary: isHacker ? 'text-green-500/80' : isDeveloper ? 'text-slate-400' : 'text-gray-600',
    textMuted: isHacker ? 'text-green-600/60' : isDeveloper ? 'text-slate-500' : 'text-gray-500',
    accentColor: isHacker ? 'text-green-400' : isDeveloper ? 'text-cyan-400' : 'text-blue-600',
    borderColor: isHacker ? 'border-green-500' : isDeveloper ? 'border-slate-700' : 'border-gray-200',
    buttonPrimary: isHacker
      ? 'bg-green-500 text-black border-2 border-green-400 shadow-[0_0_20px_rgba(16,185,129,0.5)] hover:shadow-[0_0_30px_rgba(16,185,129,0.8)]'
      : isDeveloper
      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg shadow-xl hover:shadow-2xl'
      : 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full shadow-lg hover:shadow-xl',
    buttonSecondary: isHacker
      ? 'border-2 border-green-500 text-green-400 hover:bg-green-500 hover:text-black'
      : isDeveloper
      ? 'border-2 border-cyan-500 text-cyan-400 rounded-lg hover:bg-cyan-500 hover:text-slate-900'
      : 'border-2 border-blue-600 text-blue-600 rounded-full hover:bg-blue-600 hover:text-white',
    inputBg: isHacker ? 'bg-black border-2 border-green-500' : isDeveloper ? 'bg-slate-800 border-slate-600' : 'bg-white border-gray-300',
    inputText: isHacker ? 'text-green-400' : isDeveloper ? 'text-slate-100' : 'text-gray-900',
    inputFocus: isHacker
      ? 'focus:border-green-400 focus:ring-green-500/50'
      : isDeveloper
      ? 'focus:border-cyan-500 focus:ring-cyan-500/50'
      : 'focus:border-blue-500 focus:ring-blue-500/50',
    dividerColor: isHacker ? 'bg-green-500' : isDeveloper ? 'bg-cyan-500' : 'bg-blue-600',
    skillBadgeBg: isHacker
      ? 'bg-black border-2 border-green-500 text-green-400'
      : isDeveloper
      ? 'bg-slate-700 text-cyan-300'
      : 'bg-gray-100 text-gray-700',
    skillBadgeHover: isHacker
      ? 'hover:bg-green-500 hover:text-black hover:shadow-[0_0_15px_rgba(16,185,129,0.5)]'
      : isDeveloper
      ? 'hover:bg-slate-600 hover:text-cyan-200'
      : 'hover:bg-gray-200',
    formatText: (text: string) => (isHacker ? `> ${text}` : text),
    formatBrackets: (text: string) => (isHacker ? `[ ${text} ]` : text),
    formatComment: (text: string) => (isHacker ? `// ${text}` : text),
  };
};
