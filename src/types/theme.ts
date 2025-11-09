export type ThemeType = 'professional' | 'developer' | 'hacker';

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  border: string;
  cardBg: string;
  gradient: string;
}

export interface Theme {
  id: ThemeType;
  name: string;
  description: string;
  colors: ThemeColors;
  fontFamily: string;
  buttonStyle: string;
  cardStyle: string;
  headerStyle: string;
}

export const themes: Record<ThemeType, Theme> = {
  professional: {
    id: 'professional',
    name: 'Professional & Corporate',
    description: 'Clean, minimal design perfect for serious job applications and corporate environments',
    colors: {
      primary: '#2563eb',
      secondary: '#1e40af',
      accent: '#3b82f6',
      background: '#ffffff',
      surface: '#f8fafc',
      text: '#1e293b',
      textSecondary: '#64748b',
      border: '#e2e8f0',
      cardBg: '#ffffff',
      gradient: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)'
    },
    fontFamily: "'Inter', sans-serif",
    buttonStyle: 'rounded-lg',
    cardStyle: 'rounded-xl shadow-sm',
    headerStyle: 'bg-white/80 backdrop-blur-md border-b border-gray-200'
  },
  developer: {
    id: 'developer',
    name: 'Modern Developer Style',
    description: 'Sleek dark UI with vibrant accents and smooth animations',
    colors: {
      primary: '#06b6d4',
      secondary: '#0891b2',
      accent: '#22d3ee',
      background: '#0f172a',
      surface: '#1e293b',
      text: '#f1f5f9',
      textSecondary: '#94a3b8',
      border: '#334155',
      cardBg: '#1e293b',
      gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)'
    },
    fontFamily: "'Space Grotesk', sans-serif",
    buttonStyle: 'rounded-lg',
    cardStyle: 'rounded-2xl shadow-2xl',
    headerStyle: 'bg-slate-900/80 backdrop-blur-md border-b border-slate-700'
  },
  hacker: {
    id: 'hacker',
    name: 'Hacker / Gaming Identity',
    description: 'Dark theme with neon accents, bold personality, and cyberpunk vibes',
    colors: {
      primary: '#10b981',
      secondary: '#059669',
      accent: '#34d399',
      background: '#000000',
      surface: '#0a0a0a',
      text: '#00ff00',
      textSecondary: '#4ade80',
      border: '#10b981',
      cardBg: '#0f0f0f',
      gradient: 'linear-gradient(135deg, #10b981 0%, #14b8a6 50%, #06b6d4 100%)'
    },
    fontFamily: "'Fira Code', monospace",
    buttonStyle: 'rounded-none border-2',
    cardStyle: 'rounded-none border-2 shadow-[0_0_15px_rgba(16,185,129,0.3)]',
    headerStyle: 'bg-black/90 backdrop-blur-sm border-b-2 border-green-500'
  }
};
