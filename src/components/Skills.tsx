import React from 'react';
import { Code, Smartphone, Database, Shield, Server, Globe } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Web Development',
      icon: Globe,
      color: 'blue',
      skills: ['Angular', 'React', 'Node.js', 'Express.js', 'Firebase', 'Firestore']
    },
    {
      title: 'Mobile Apps',
      icon: Smartphone,
      color: 'cyan',
      skills: ['React Native', 'Expo + EAS', 'OpenRouteService', 'Google APIs']
    },
    {
      title: 'Databases',
      icon: Database,
      color: 'green',
      skills: ['SQL', 'PL/SQL', 'Firestore', 'MongoDB']
    },
    {
      title: 'Backend Security',
      icon: Shield,
      color: 'red',
      skills: ['Helmet.js', 'XSS Protection', 'HPP', 'Rate Limiting', 'CORS', 'Mongo Sanitization']
    },
    {
      title: 'Security & Pentesting',
      icon: Server,
      color: 'purple',
      skills: ['DDoS Protection', 'Brute Force Prevention', 'SQL Injection Prevention', 'Kali Linux', 'Ubuntu']
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: 'from-blue-500 to-blue-600 bg-blue-50 text-blue-700',
      cyan: 'from-cyan-500 to-cyan-600 bg-cyan-50 text-cyan-700',
      green: 'from-green-500 to-green-600 bg-green-50 text-green-700',
      red: 'from-red-500 to-red-600 bg-red-50 text-red-700',
      purple: 'from-purple-500 to-purple-600 bg-purple-50 text-purple-700'
    };
    return colorMap[color as keyof typeof colorMap];
  };

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, secure, and scalable applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            const colorClasses = getColorClasses(category.color);
            
            return (
              <div
                key={category.title}
                className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center mb-6">
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${colorClasses.split(' ').slice(0, 2).join(' ')} text-white mr-4`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{category.title}</h3>
                </div>

                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skill}
                      className="flex items-center group-hover:translate-x-2 transition-transform duration-300"
                      style={{ transitionDelay: `${skillIndex * 50}ms` }}
                    >
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${colorClasses.split(' ').slice(0, 2).join(' ')} mr-3`}></div>
                      <span className="text-gray-700 font-medium">{skill}</span>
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