import React, { useState, useEffect } from 'react';
import { ExternalLink, Github, Smartphone, Shield, Globe, Database, X, ChevronLeft, ChevronRight, Skull } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { getThemeStyles } from '../utils/themeUtils';

const Projects = () => {
  const { currentTheme, theme } = useTheme();
  const styles = getThemeStyles(currentTheme);
  const [currentImageIndexes, setCurrentImageIndexes] = useState<{ [key: number]: number }>({
    0: 0,
    1: 0,
    2: 0,
    3: 0
  });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [modalImageIndex, setModalImageIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [showSwipeHint, setShowSwipeHint] = useState(true);
  
  const tunisianRiseImages = [
    '/images/projects/tunisianrise-1.PNG',
    '/images/projects/tunisianrise-2.PNG',
    '/images/projects/tunisianrise-3.PNG',
    '/images/projects/tunisianrise-4.PNG'
  ];

  const secureBackendImages = [
    '/images/projects/inf1.PNG',
    '/images/projects/inf2.PNG',
     '/images/projects/inf3.PNG',
    '/images/projects/inf4.PNG',
     '/images/projects/inf5.PNG',
    '/images/projects/inf6.PNG',
     '/images/projects/inf7.PNG',
    '/images/projects/inf8.PNG',
     '/images/projects/inf9.PNG',
    '/images/projects/inf10.PNG'
  ];

  const infectedSoulsImages = [
    '/images/projects/adm1.PNG',
    '/images/projects/adm2.PNG',
     '/images/projects/adm3.PNG',
    '/images/projects/adm4.PNG',
     '/images/projects/adm5.PNG',
    '/images/projects/adm6.PNG',
     '/images/projects/adm7.PNG'
  ];

  const cybersecurityImages = [
    '/images/projects/cybersecurity-1.png',
    '/images/projects/cybersecurity-2.png',
    '/images/projects/cybersecurity-3.png'
  ];

  const allProjectImages = [
    secureBackendImages,
    tunisianRiseImages,
    infectedSoulsImages,
    cybersecurityImages
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndexes((prev) => ({
        0: (prev[0] + 1) % secureBackendImages.length,
        1: (prev[1] + 1) % tunisianRiseImages.length,
        2: (prev[2] + 1) % infectedSoulsImages.length,
        3: (prev[3] + 1) % cybersecurityImages.length
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!selectedProject?.images || !selectedImage) return;

      if (e.key === 'ArrowRight') {
        const nextIndex = (modalImageIndex + 1) % selectedProject.images.length;
        setModalImageIndex(nextIndex);
        setSelectedImage(selectedProject.images[nextIndex]);
        setShowSwipeHint(false);
      } else if (e.key === 'ArrowLeft') {
        const prevIndex = modalImageIndex === 0 ? selectedProject.images.length - 1 : modalImageIndex - 1;
        setModalImageIndex(prevIndex);
        setSelectedImage(selectedProject.images[prevIndex]);
        setShowSwipeHint(false);
      } else if (e.key === 'Escape') {
        setSelectedImage(null);
        setSelectedProject(null);
        setShowSwipeHint(true);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [selectedProject, selectedImage, modalImageIndex]);

  const projects = [
 {
  title: 'InfectedSouls',
  category: 'Gaming Community Forum',
  icon: Skull,
  color: 'from-green-500 to-emerald-600',
  description: 'InfectedSouls is a gaming community forum (infectedsouls.net) built with a React frontend and a Node/Express + MongoDB backend. It includes user registration/login, email verification (via a Google app / Gmail API), posts & comments, moderation tools, and security hardening.',
  technologies: ['React', 'Express.js', 'Node.js', 'MongoDB', 'Mongoose', 'Google OAuth / Gmail API', 'JWT', 'Nodemailer'],
  features: [
    'React SPA frontend',
    'Express + Node.js API',
    'MongoDB (Mongoose) persistent storage',
    'Email verification using Google (OAuth2 + Gmail API)',
    'User authentication (JWT)',
    'Commenting & CRUD for posts/comments',
    'Profanity filtering + moderation tools',
    'IP-based rate limiting and request throttling',
    'Security middleware (helmet, CORS, input validation)',
    'Admin roles & protected routes'
  ],
  images: secureBackendImages,
  videoUrl: 'https://www.youtube.com/embed/S0bOACxoVXc',
  demoUrl: 'https://infectedsouls.net'
},
    {
      title: 'Tunisian Rise',
      category: 'Web App',
      icon: Globe,
      color: 'from-blue-500 to-cyan-500',
      description: 'A web platform connecting the Tunisian diaspora and local initiatives to foster collaboration, development, and innovation across Tunisia.',
      technologies: ['React', 'Node.js', 'Firebase', 'Firestore', 'MongoDB', 'Web App'],
      features: ['Tunisian Diaspora', 'Community Connection', 'Local Initiatives', 'Innovation Hub'],
      images: tunisianRiseImages,
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      demoUrl: '#'
    },
    {
  title: 'Infected Souls Admin Test Portal',
  category: 'Admin Test Platform',
  icon: Globe, // you can change this to a more fitting icon if you want
  color: 'from-red-500 to-orange-500',
  description: 'React + Firebase portal where players take admin tests and high-grade admins review and approve or reject them. Secure Gmail-only login and Firestore-backed test management.',
  technologies: ['React', 'Firebase Auth', 'Firestore', 'JavaScript', 'Responsive Design'],
  features: [
    'Player Admin Test Submission',
    'High-Grade Admin Review Panel',
    'Gmail-Only Login',
    'Firestore Data Management',
    'Role-Based Access Control'
  ],
  images: infectedSoulsImages, // replace with your actual imported image array
  videoUrl: null, // replace with your portal demo video if you have one
  demoUrl: 'https://admintest.infectedsouls.net/'
},

    {
      title: 'Cybersecurity Labs',
      category: 'Security Research',
      icon: Database,
      color: 'from-red-500 to-pink-500',
      description: 'Virtual environments designed for penetration testing and network defense training using industry-standard tools.',
      technologies: ['GNS3', 'pfSense', 'VMware', 'Ubuntu', 'Kali Linux'],
      features: ['Virtual Lab Setup', 'Penetration Testing', 'Network Defense', 'Security Training'],
      images: cybersecurityImages,
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      demoUrl: '#'
    }
  ];

  return (
    <section id="projects" className={`py-20 ${styles.sectionBg} transition-colors duration-500`}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold ${styles.textPrimary} mb-4`}>
            {currentTheme === 'hacker' ? '> FEATURED_PROJECTS' : 'Featured Projects'}
          </h2>
          <div className="w-24 h-1 mx-auto mb-6" style={{ background: theme.colors.gradient }}></div>
          <p className={`text-xl ${styles.textSecondary} max-w-2xl mx-auto`}>
            {currentTheme === 'hacker' && '// '}
            A showcase of my work in web development, mobile apps, and cybersecurity
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <div
                key={project.title}
                className={`group ${styles.cardBg} ${currentTheme === 'hacker' ? 'border-2' : 'rounded-2xl'} overflow-hidden ${styles.cardShadow} hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${styles.cardHoverShadow}`}
                style={{
                  animationDelay: `${index * 150}ms`,
                  backgroundColor: theme.colors.cardBg,
                  borderColor: currentTheme === 'hacker' ? theme.colors.border : 'transparent'
                }}
              >
                {/* Project Image */}
                <div
                  className="relative overflow-hidden h-48 cursor-pointer"
                  onClick={() => {
                    if (project.images) {
                      setSelectedProject(project);
                      setModalImageIndex(currentImageIndexes[index]);
                      setSelectedImage(project.images[currentImageIndexes[index]]);
                      setShowSwipeHint(true);
                    } else if (project.image) {
                      setSelectedImage(project.image);
                      setSelectedProject(null);
                    }
                  }}
                >
                  {project.images ? (
                    <div className="relative w-full h-full">
                      <img
                        src={project.images[currentImageIndexes[index]]}
                        alt={`${project.title} screenshot ${currentImageIndexes[index] + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {/* Image indicators */}
                      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
                        {project.images.map((_, imgIndex) => (
                          <div
                            key={imgIndex}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${
                              imgIndex === currentImageIndexes[index]
                                ? 'bg-white'
                                : 'bg-white/50'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  ) : (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300"></div>
                  <div className={`absolute top-4 left-4 p-2 rounded-lg bg-gradient-to-r ${project.color} text-white`}>
                    <Icon size={20} />
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-blue-600 font-medium text-sm uppercase tracking-wide">
                        {project.category}
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-800 mb-3 uppercase tracking-wide">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-800 mb-3 uppercase tracking-wide">Key Features</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {project.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${project.color}`}></div>
                          <span className="text-gray-600 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Project Links */}
                  <div className="flex gap-4 pt-4 border-t">
                    <button
                      onClick={() => setSelectedVideo(project.videoUrl)}
                      className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors duration-300"
                    >
                      <ExternalLink size={16} />
                      <span className="text-sm font-medium">Video</span>
                    </button>
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-300"
                    >
                      <ExternalLink size={16} />
                      <span className="text-sm font-medium">View</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">Want to see more of my work or collaborate on a project?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
          >
            Let's Connect
            <ExternalLink size={18} />
          </a>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => {
            setSelectedImage(null);
            setSelectedProject(null);
            setShowSwipeHint(true);
          }}
          onTouchStart={(e) => {
            setTouchStart(e.targetTouches[0].clientX);
            setShowSwipeHint(false);
          }}
          onTouchMove={(e) => setTouchEnd(e.targetTouches[0].clientX)}
          onTouchEnd={() => {
            if (!selectedProject?.images) return;

            if (touchStart - touchEnd > 75) {
              const nextIndex = (modalImageIndex + 1) % selectedProject.images.length;
              setModalImageIndex(nextIndex);
              setSelectedImage(selectedProject.images[nextIndex]);
            }

            if (touchStart - touchEnd < -75) {
              const prevIndex = modalImageIndex === 0 ? selectedProject.images.length - 1 : modalImageIndex - 1;
              setModalImageIndex(prevIndex);
              setSelectedImage(selectedProject.images[prevIndex]);
            }
          }}
        >
          <button
            onClick={() => {
              setSelectedImage(null);
              setSelectedProject(null);
              setShowSwipeHint(true);
            }}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors duration-300 z-20"
          >
            <X size={24} />
          </button>

          {selectedProject?.images && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  const prevIndex = modalImageIndex === 0 ? selectedProject.images.length - 1 : modalImageIndex - 1;
                  setModalImageIndex(prevIndex);
                  setSelectedImage(selectedProject.images[prevIndex]);
                  setShowSwipeHint(false);
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all duration-300 z-20 backdrop-blur-sm"
              >
                <ChevronLeft size={28} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  const nextIndex = (modalImageIndex + 1) % selectedProject.images.length;
                  setModalImageIndex(nextIndex);
                  setSelectedImage(selectedProject.images[nextIndex]);
                  setShowSwipeHint(false);
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all duration-300 z-20 backdrop-blur-sm"
              >
                <ChevronRight size={28} />
              </button>
            </>
          )}

          <div className="relative" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage}
              alt="Project preview"
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            />

            {selectedProject?.images && (
              <>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">
                  {selectedProject.images.map((_: any, index: number) => (
                    <button
                      key={index}
                      onClick={(e) => {
                        e.stopPropagation();
                        setModalImageIndex(index);
                        setSelectedImage(selectedProject.images[index]);
                        setShowSwipeHint(false);
                      }}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                        index === modalImageIndex
                          ? 'bg-white w-8'
                          : 'bg-white/50 hover:bg-white/75'
                      }`}
                    />
                  ))}
                </div>

                {showSwipeHint && (
                  <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-full shadow-lg animate-bounce">
                    <p className="text-sm font-medium flex items-center gap-2">
                      <ChevronLeft size={16} />
                      Swipe or use arrows to navigate
                      <ChevronRight size={16} />
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* Video Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <button
            onClick={() => setSelectedVideo(null)}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors duration-300 z-10"
          >
            <X size={24} />
          </button>
          <div
            className="w-full max-w-5xl aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={`${selectedVideo}?autoplay=1`}
              title="Project video"
              className="w-full h-full rounded-lg"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              frameBorder="0"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
