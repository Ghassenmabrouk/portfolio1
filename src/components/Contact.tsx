import React, { useState } from 'react';
import { Mail, Github, Linkedin, MapPin, Send, Facebook, AlertCircle } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { getThemeStyles } from '../utils/themeUtils';

const Contact = () => {
  const { currentTheme, theme } = useTheme();
  const styles = getThemeStyles(currentTheme);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [showGitHubWarning, setShowGitHubWarning] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  const handleGitHubClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowGitHubWarning(true);
  };

  const proceedToGitHub = () => {
    window.open('https://github.com/Ghassenmabrouk', '_blank', 'noopener noreferrer');
    setShowGitHubWarning(false);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'gaston20192020@gmail.com',
      href: 'mailto:gaston20192020@gmail.com',
      color: 'text-blue-600'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Tunisia',
      href: '#',
      color: 'text-green-600'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: '@ghassenmabrouk',
      href: 'https://github.com/Ghassenmabrouk',
      color: 'text-gray-700',
      onClick: handleGitHubClick,
      warning: true
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Ghassen Mabrouk',
      href: 'https://www.linkedin.com/in/ghassen-mabrouk-404412325/',
      color: 'text-blue-700'
    },
    {
      icon: Facebook,
      label: 'Facebook',
      value: 'Ghassen Mabrouk',
      href: 'https://www.facebook.com/ghsan.mbrwk/',
      color: 'text-blue-500'
    }
  ];

  return (
    <>
      {/* GitHub Warning Modal */}
      {showGitHubWarning && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className={`${styles.cardBg} rounded-2xl max-w-md w-full p-6 ${styles.cardShadow}`} style={{ backgroundColor: theme.colors.surface }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <AlertCircle className="text-yellow-600" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Important Notice</h3>
            </div>
            
            <div className="mb-6">
              <p className="text-gray-700 mb-3">
                For security‑sensitive and production projects, the source code is intentionally kept private to prevent vulnerabilities and misuse.
              </p>
              <p className="text-gray-700">
                This reflects real‑world best practices in cybersecurity and professional development.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowGitHubWarning(false)}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors duration-300"
              >
                Cancel
              </button>
              <button
                onClick={proceedToGitHub}
                className="flex-1 px-4 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-300 flex items-center justify-center gap-2"
              >
                <Github size={18} />
                Continue to GitHub
              </button>
            </div>
          </div>
        </div>
      )}

      <section id="contact" className={`py-20 ${styles.sectionBg} relative overflow-hidden transition-colors duration-500`}>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23e5f3ff%22 fill-opacity=%220.3%22%3E%3Ccircle cx=%229%22 cy=%229%22 r=%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>
        
        <div className="container mx-auto px-6 relative">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold ${styles.textPrimary} mb-4`}>
              {currentTheme === 'hacker' ? "> LET'S_CONNECT" : "Let's Connect"}
            </h2>
            <div className="w-24 h-1 mx-auto mb-6" style={{ background: theme.colors.gradient }}></div>
            <p className={`text-xl ${styles.textSecondary} max-w-2xl mx-auto`}>
              {currentTheme === 'hacker' && '// '}
              Ready to collaborate on your next project or discuss opportunities? I'd love to hear from you!
            </p>
          </div>

          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Get In Touch</h3>
                <p className="text-gray-600 leading-relaxed mb-8">
                  I'm always interested in new opportunities, challenging projects, and meaningful collaborations. 
                  Whether you're looking for a developer for your team or have a project in mind, let's discuss 
                  how we can create something amazing together.
                </p>
              </div>

              <div className="grid gap-6">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <a
                      key={info.label}
                      href={info.href}
                      onClick={info.onClick || ((e) => {
                        if (info.href !== '#') {
                          e.preventDefault();
                          window.open(info.href, '_blank', 'noopener noreferrer');
                        }
                      })}
                      className={`flex items-center gap-4 p-4 bg-white/70 backdrop-blur-sm rounded-xl hover:bg-white hover:shadow-md transition-all duration-300 group relative ${info.warning ? 'cursor-pointer' : ''}`}
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className={`p-3 ${info.color} bg-gray-50 rounded-lg group-hover:scale-110 transition-transform duration-300`}>
                        <Icon size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-gray-800">{info.label}</p>
                          {info.warning && (
                            <AlertCircle size={16} className="text-yellow-500" />
                          )}
                        </div>
                        <p className="text-gray-600">{info.value}</p>
                      </div>
                      {info.warning && (
                        <div className="absolute -top-2 -right-2">
                          <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
                            Note
                          </span>
                        </div>
                      )}
                    </a>
                  );
                })}
              </div>

              {/* GitHub Notice */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="text-yellow-600 mt-0.5" size={18} />
                  <div>
                    <p className="font-medium text-yellow-800 mb-1">About My GitHub</p>
                    <p className="text-yellow-700 text-sm">
                      Security-sensitive and production projects are kept private following cybersecurity best practices. 
                      This ensures protection against vulnerabilities and maintains professional standards.
                    </p>
                  </div>
                </div>
              </div>

              {/* Interests */}
              <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6">
                <h4 className="text-lg font-bold text-gray-800 mb-4">Areas of Interest</h4>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    'Web Development',
                    'Cybersecurity',
                    'Mobile Apps',
                    'System Architecture'
                  ].map((interest) => (
                    <div key={interest} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600"></div>
                      <span className="text-gray-700 text-sm font-medium">{interest}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className={`${styles.cardBg} ${currentTheme === 'hacker' ? 'border-2' : 'rounded-2xl'} p-8 ${styles.cardShadow}`} style={{ backgroundColor: `${theme.colors.surface}80`, borderColor: currentTheme === 'hacker' ? theme.colors.border : 'transparent' }}>
              <h3 className={`text-2xl font-bold ${styles.textPrimary} mb-6`}>
                {currentTheme === 'hacker' ? '[ SEND_MESSAGE ]' : 'Send a Message'}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className={`block text-sm font-semibold ${styles.textSecondary} mb-2`}>
                    {currentTheme === 'hacker' ? '> Full Name' : 'Full Name'}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 ${styles.inputBg} ${currentTheme === 'hacker' ? 'border-2' : 'border rounded-lg'} ${styles.inputText} ${styles.inputFocus} transition-all duration-300`}
                    style={{
                      backgroundColor: theme.colors.surface,
                      borderColor: theme.colors.border,
                      color: theme.colors.text
                    }}
                    placeholder={currentTheme === 'hacker' ? '> Enter your name...' : 'Enter your name'}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className={`block text-sm font-semibold ${styles.textSecondary} mb-2`}>
                    {currentTheme === 'hacker' ? '> Email Address' : 'Email Address'}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 ${styles.inputBg} ${currentTheme === 'hacker' ? 'border-2' : 'border rounded-lg'} ${styles.inputText} ${styles.inputFocus} transition-all duration-300`}
                    style={{
                      backgroundColor: theme.colors.surface,
                      borderColor: theme.colors.border,
                      color: theme.colors.text
                    }}
                    placeholder={currentTheme === 'hacker' ? '> Enter your email...' : 'Enter your email'}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className={`block text-sm font-semibold ${styles.textSecondary} mb-2`}>
                    {currentTheme === 'hacker' ? '> Message' : 'Message'}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    className={`w-full px-4 py-3 ${styles.inputBg} ${currentTheme === 'hacker' ? 'border-2' : 'border rounded-lg'} ${styles.inputText} ${styles.inputFocus} transition-all duration-300 resize-none`}
                    style={{
                      backgroundColor: theme.colors.surface,
                      borderColor: theme.colors.border,
                      color: theme.colors.text
                    }}
                    placeholder={currentTheme === 'hacker' ? '// Tell me about your project...' : 'Tell me about your project or opportunity...'}
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className={`w-full px-6 py-4 ${styles.buttonPrimary} font-semibold transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2`}
                  style={{ background: currentTheme === 'hacker' ? theme.colors.primary : theme.colors.gradient }}
                >
                  {currentTheme === 'hacker' ? '[ SEND MESSAGE ]' : 'Send Message'}
                  <Send size={18} />
                </button>
              </form>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-16 pt-8 border-t border-gray-200">
            <p className="text-gray-600">
              © {new Date().getFullYear()} Ghassen Mabrouk. Ready to create impactful digital solutions together.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
