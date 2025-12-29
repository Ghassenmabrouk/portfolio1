import React from 'react';
import { Code, Smartphone, Database, Shield, Server, Globe } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { getThemeStyles } from '../utils/themeUtils';

const Skills = () => {
  const { currentTheme, theme } = useTheme();
  const styles = getThemeStyles(currentTheme);

  const skillCategories = [
    {
      title: 'Web Development',
      icon: Globe,
      skills: ['Angular', 'React', 'Node.js', 'Express.js', 'Firebase', 'Firestore']
    },
    {
      title: 'Mobile Apps',
      icon: Smartphone,
      skills: ['React Native', 'Expo + EAS', 'OpenRouteService', 'Google APIs']
    },
    {
      title: 'Databases',
      icon: Database,
      skills: ['SQL', 'PL/SQL', 'Firestore', 'MongoDB']
    },
    {
      title: 'Backend Security',
      icon: Shield,
      skills: ['Helmet.js', 'XSS Protection', 'HPP', 'Rate Limiting', 'CORS', 'Mongo Sanitization']
    },
    {
      title: 'Security & Pentesting',
      icon: Server,
      skills: ['DDoS Protection', 'Brute Force Prevention', 'SQL Injection Prevention', 'Kali Linux', 'Ubuntu']
    },
    {
      title: 'AI / Machine Learning',
      icon: Code,
      skills: ['Face Recognition', 'Computer Vision', 'TensorFlow', 'PyTorch']
    }
  ];

  return (
    <section id="skills" className={`py-20 transition-colors duration-500`} style={{ backgroundColor: currentTheme === 'professional' ? '#f8fafc' : theme.colors.background }}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold ${styles.textPrimary} mb-4`}>
            {currentTheme === 'hacker' ? '> SKILLS_&_EXPERTISE' : 'Skills & Expertise'}
          </h2>
          <div className={`w-24 h-1 mx-auto mb-6`} style={{ background: theme.colors.gradient }}></div>
          <p className={`text-xl ${styles.textSecondary} max-w-2xl mx-auto`}>
            {currentTheme === 'hacker' && '// '}
            A comprehensive toolkit for building modern, secure, and scalable applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <div
                key={category.title}
                className={`group ${styles.cardBg} ${currentTheme === 'hacker' ? 'border-2' : 'rounded-2xl'} p-8 ${styles.cardShadow} hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${styles.cardHoverShadow}`}
                style={{
                  animationDelay: `${index * 100}ms`,
                  backgroundColor: theme.colors.cardBg,
                  borderColor: currentTheme === 'hacker' ? theme.colors.border : 'transparent'
                }}
              >
                <div className="flex items-center mb-6">
                  <div
                    className={`p-3 ${currentTheme === 'hacker' ? 'border-2' : 'rounded-xl'} text-white mr-4 transition-all duration-300 group-hover:scale-110`}
                    style={{
                      background: theme.colors.gradient,
                      borderColor: currentTheme === 'hacker' ? theme.colors.primary : 'transparent'
                    }}
                  >
                    <Icon size={24} />
                  </div>
                  <h3 className={`text-xl font-bold ${styles.textPrimary}`}>
                    {currentTheme === 'hacker' ? `[ ${category.title} ]` : category.title}
                  </h3>
                </div>

                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skill}
                      className="flex items-center group-hover:translate-x-2 transition-transform duration-300"
                      style={{ transitionDelay: `${skillIndex * 50}ms` }}
                    >
                      <div
                        className={`w-2 h-2 ${currentTheme === 'hacker' ? '' : 'rounded-full'} mr-3`}
                        style={{ backgroundColor: theme.colors.accent }}
                      ></div>
                      <span className={`${styles.textSecondary} font-medium`}>
                        {currentTheme === 'hacker' ? `> ${skill}` : skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
