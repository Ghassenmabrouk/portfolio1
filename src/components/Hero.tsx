import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Hero = () => {
  const { currentTheme } = useTheme();

  const getBackgroundStyle = () => {
    if (currentTheme === 'hacker') {
      return 'bg-black';
    }
    if (currentTheme === 'developer') {
      return 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900';
    }
    return 'bg-gradient-to-br from-blue-50 via-white to-cyan-50';
  };

  const getPatternStyle = () => {
    if (currentTheme === 'hacker') {
      return "bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%2310b981%22 fill-opacity=%220.1%22%3E%3Ccircle cx=%229%22 cy=%229%22 r=%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50";
    }
    if (currentTheme === 'developer') {
      return "bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%2306b6d4%22 fill-opacity=%220.1%22%3E%3Ccircle cx=%229%22 cy=%229%22 r=%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50";
    }
    return "bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23e5f3ff%22 fill-opacity=%220.4%22%3E%3Ccircle cx=%229%22 cy=%229%22 r=%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50";
  };

  const getTitleGradient = () => {
    if (currentTheme === 'hacker') {
      return 'bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400';
    }
    if (currentTheme === 'developer') {
      return 'bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500';
    }
    return 'bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-800';
  };

  const getSubtitleColor = () => {
    if (currentTheme === 'hacker') return 'text-green-300';
    if (currentTheme === 'developer') return 'text-cyan-300';
    return 'text-gray-500';
  };

  const getTextColor = () => {
    if (currentTheme === 'hacker') return 'text-green-400';
    if (currentTheme === 'developer') return 'text-slate-300';
    return 'text-gray-600';
  };

  const getDescriptionColor = () => {
    if (currentTheme === 'hacker') return 'text-gray-400';
    if (currentTheme === 'developer') return 'text-slate-400';
    return 'text-gray-500';
  };

  const getPrimaryButtonStyle = () => {
    if (currentTheme === 'hacker') {
      return 'px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-black font-bold hover:from-green-400 hover:to-emerald-500 hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] transform hover:-translate-y-1 hover:scale-105 transition-all duration-300 rounded-md border border-green-400/50';
    }
    if (currentTheme === 'developer') {
      return 'px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300';
    }
    return 'px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300';
  };

  const getSecondaryButtonStyle = () => {
    if (currentTheme === 'hacker') {
      return 'px-8 py-4 border border-green-500/50 text-gray-300 font-semibold hover:bg-green-500/10 hover:border-green-400 hover:text-green-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.2)] transition-all duration-300 rounded-md';
    }
    if (currentTheme === 'developer') {
      return 'px-8 py-4 border-2 border-cyan-500 text-cyan-400 rounded-lg font-semibold hover:bg-cyan-500 hover:text-slate-900 transition-all duration-300';
    }
    return 'px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-full font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300';
  };

  const getSocialIconStyle = () => {
    if (currentTheme === 'hacker') {
      return 'p-3 bg-gradient-to-br from-gray-900 to-black border border-green-500/30 rounded-md shadow-[0_0_15px_rgba(16,185,129,0.2)] hover:shadow-[0_0_25px_rgba(16,185,129,0.4)] hover:border-green-400/50 transform hover:-translate-y-1 hover:scale-110 transition-all duration-300 text-gray-400 hover:text-green-400';
    }
    if (currentTheme === 'developer') {
      return 'p-3 bg-slate-800 rounded-lg shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 text-cyan-400 hover:text-cyan-300';
    }
    return 'p-3 bg-white rounded-full shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 text-gray-700 hover:text-blue-600';
  };

  const getScrollIndicatorColor = () => {
    if (currentTheme === 'hacker') return 'text-gray-500 hover:text-green-400';
    if (currentTheme === 'developer') return 'text-cyan-400 hover:text-cyan-300';
    return 'text-gray-400 hover:text-blue-600';
  };

  const formatText = (text: string) => {
    if (currentTheme === 'hacker') {
      return `> ${text}`;
    }
    return text;
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className={`absolute inset-0 ${getBackgroundStyle()}`}></div>
      <div className={`absolute inset-0 ${getPatternStyle()}`}></div>

      <div className="container mx-auto px-6 relative">
        <div className="text-center">
          <div className="animate-fade-in">
            <h1 className={`text-5xl md:text-7xl font-bold mb-2 ${getTitleGradient()} bg-clip-text text-transparent`}>
              {currentTheme === 'hacker' ? 'GHASSEN_MABROUK' : 'Ghassen Mabrouk'}
            </h1>
            <p className={`text-lg md:text-xl ${getSubtitleColor()} mb-6 italic`}>
              {currentTheme === 'hacker' ? '// You can call me Day if it\'s hard to spell!' : 'You can call me Day if it\'s hard to spell!'}
            </p>
            <p className={`text-xl md:text-2xl ${getTextColor()} mb-8 max-w-2xl mx-auto`}>
              {formatText('Full-Stack Web Developer & Cybersecurity Enthusiast from Tunisia')}
            </p>
            <p className={`text-lg ${getDescriptionColor()} mb-12 max-w-xl mx-auto leading-relaxed`}>
              {currentTheme === 'hacker'
                ? '// Building modern, efficient, and secure digital solutions for web, mobile, gaming, and AI applications.'
                : 'Building modern, efficient, and secure digital solutions for web, mobile, gaming, and AI applications.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a href="#projects" className={getPrimaryButtonStyle()}>
              {currentTheme === 'hacker' ? '[ View My Work ]' : 'View My Work'}
            </a>
            <a href="#contact" className={getSecondaryButtonStyle()}>
              {currentTheme === 'hacker' ? '[ Get In Touch ]' : 'Get In Touch'}
            </a>
          </div>

          <div className="flex items-center justify-center gap-6 mb-16">
            <a
              href="https://github.com/Ghassenmabrouk"
              target="_blank"
              rel="noopener noreferrer"
              className={getSocialIconStyle()}
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/ghassen-mabrouk-404412325/"
              target="_blank"
              rel="noopener noreferrer"
              className={getSocialIconStyle()}
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:gaston20192020@gmail.com"
              className={getSocialIconStyle()}
            >
              <Mail size={24} />
            </a>
          </div>

          <div className="animate-bounce">
            <a href="#about" className={`inline-block p-2 ${getScrollIndicatorColor()} transition-colors duration-300`}>
              <ChevronDown size={32} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
