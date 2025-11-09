import React from 'react';
import { MapPin, Code, Shield, Smartphone } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { getThemeStyles } from '../utils/themeUtils';

const About = () => {
  const { currentTheme, theme } = useTheme();
  const styles = getThemeStyles(currentTheme);

  return (
    <section id="about" className={`py-20 ${styles.sectionBg} transition-colors duration-500`}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold ${styles.textPrimary} mb-4`}>
            {currentTheme === 'hacker' ? '> ABOUT_ME' : 'About Me'}
          </h2>
          <div className={`w-24 h-1 ${styles.dividerColor} mx-auto`} style={{ background: theme.colors.gradient }}></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div
                className={`w-96 h-96 mx-auto ${currentTheme === 'hacker' ? 'border-2' : 'rounded-2xl'} p-2 ${currentTheme === 'hacker' ? styles.cardShadow : ''}`}
                style={{
                  background: theme.colors.gradient,
                  borderColor: currentTheme === 'hacker' ? theme.colors.primary : 'transparent'
                }}
              >
                <img
                  src="https://i.ibb.co/7trj63Hx/portfolioimage.jpg"
                  alt="Ghassen Mabrouk"
                  className={`w-full h-full object-cover ${currentTheme === 'hacker' ? '' : 'rounded-xl'}`}
                />
              </div>
              <div
                className={`absolute -bottom-4 -right-4 text-white p-3 ${currentTheme === 'hacker' ? 'border-2' : 'rounded-full'}`}
                style={{
                  backgroundColor: theme.colors.accent,
                  borderColor: currentTheme === 'hacker' ? theme.colors.primary : 'transparent',
                  boxShadow: currentTheme === 'hacker' ? `0 0 20px ${theme.colors.accent}` : 'none'
                }}
              >
                <MapPin size={24} />
              </div>
            </div>

            <div className="space-y-6">
              <div className={`flex items-center gap-3 ${styles.textSecondary} mb-4`}>
                <MapPin size={20} style={{ color: theme.colors.accent }} />
                <span className="text-lg">
                  {currentTheme === 'hacker' ? '> Tunisia' : 'Tunisia'}
                </span>
              </div>

              <p className={`${styles.textSecondary} leading-relaxed text-lg`}>
                {currentTheme === 'hacker' && '// '}
                I'm a professional Web Developer from Tunisia with a strong interest in
                <span className="font-semibold" style={{ color: theme.colors.accent }}> cybersecurity</span>,
                <span className="font-semibold" style={{ color: theme.colors.primary }}> mobile apps</span>, and
                <span className="font-semibold" style={{ color: theme.colors.accent }}> modern web technologies</span>.
                I build clean, efficient, and secure solutions.
              </p>

              <p className={`${styles.textSecondary} leading-relaxed text-lg`}>
                {currentTheme === 'hacker' && '// '}
                My journey spans from frontend frameworks like Angular and React to backend
                technologies with Node.js and Express.js. I also dive deep into cybersecurity
                practices, conducting penetration testing and building secure network infrastructures.
              </p>

              <div className="grid grid-cols-1 gap-4 mt-8">
                {[
                  { icon: <div className="w-3 h-3 rounded-full" style={{ backgroundColor: theme.colors.accent }}></div>, title: 'Problem Solver', desc: 'Analytical thinking and creative solutions' },
                  { icon: <Shield size={24} style={{ color: theme.colors.accent }} />, title: 'Security Focused', desc: 'Ethical hacking & protection from attacks' },
                  { icon: <Code size={24} style={{ color: theme.colors.primary }} />, title: 'Full Stack Development', desc: 'Modern frameworks & clean code' },
                  { icon: <Smartphone size={24} style={{ color: theme.colors.accent }} />, title: 'Mobile Apps', desc: 'React Native & cross-platform development' },
                  { icon: <div className="w-6 h-6 flex items-center justify-center rounded text-white text-xs font-bold" style={{ backgroundColor: theme.colors.secondary }}>API</div>, title: 'Backend Systems', desc: 'APIs & database architecture' }
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-4 p-4 ${styles.cardBg} ${currentTheme === 'hacker' ? 'border' : 'rounded-lg'} transition-all duration-300 hover:scale-105 ${styles.cardHoverShadow}`}
                    style={{
                      backgroundColor: `${theme.colors.surface}`,
                      borderColor: currentTheme === 'hacker' ? theme.colors.border : 'transparent'
                    }}
                  >
                    {item.icon}
                    <div>
                      <h4 className={`font-semibold ${styles.textPrimary}`}>
                        {currentTheme === 'hacker' ? `[ ${item.title} ]` : item.title}
                      </h4>
                      <p className={`${styles.textMuted} text-sm`}>
                        {currentTheme === 'hacker' ? `// ${item.desc}` : item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
