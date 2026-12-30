import { useState, useEffect } from 'react';
import { ExternalLink, Shield, Globe, X, ChevronLeft, ChevronRight, Skull, Car, Package, Users, Brain } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { getThemeStyles } from '../utils/themeUtils';

const tunisianRiseImages = [
  '/images/projects/tunisianrise/tunisianrise-1.png',
  '/images/projects/tunisianrise/tunisianrise-2.png',
  '/images/projects/tunisianrise/tunisianrise-3.png',
  '/images/projects/tunisianrise/tunisianrise-4.png',
  '/images/projects/tunisianrise/tunisianrise-5.png',
  '/images/projects/tunisianrise/tunisianrise-6.png',
  '/images/projects/tunisianrise/tunisianrise-7.png',
  '/images/projects/tunisianrise/tunisianrise-8.png'
];

const secureBackendImages = [
  '/images/projects/forum/forum-1.png',
  '/images/projects/forum/forum-2.png',
  '/images/projects/forum/forum-3.png',
  '/images/projects/forum/forum-4.png',
  '/images/projects/forum/forum-5.png',
  '/images/projects/forum/forum-6.png',
  '/images/projects/forum/forum-7.png',
  '/images/projects/forum/forum-8.png',
  '/images/projects/forum/forum-9.png',
  '/images/projects/forum/forum-10.png',
  '/images/projects/forum/forum-11.png',
  '/images/projects/forum/forum-12.png',
  '/images/projects/forum/forum-13.png',
  '/images/projects/forum/forum-14.png',
  '/images/projects/forum/forum-15.png',
  '/images/projects/forum/forum-16.png',
  '/images/projects/forum/forum-17.png',
  '/images/projects/forum/forum-18.png',
  '/images/projects/forum/forum-19.png',
  '/images/projects/forum/forum-20.png',
  '/images/projects/forum/forum-21.png',
  '/images/projects/forum/forum-22.png',
  '/images/projects/forum/forum-23.png'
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

const ubcImages = [
  '/images/projects/ubc1.png',
  '/images/projects/ubc2.png',
  '/images/projects/ubc3.png',
  '/images/projects/ubc4.png'
];

const loxuryaImages = [
  '/images/projects/lox1.PNG',
  '/images/projects/lox2.PNG',
  '/images/projects/lox3.PNG',
  '/images/projects/lox4.PNG',
  '/images/projects/lox5.PNG',
  '/images/projects/lox6.PNG',
  '/images/projects/lox7.PNG',
  '/images/projects/lox8.PNG'
];

const bmcImages = [
  '/images/projects/bmc1.PNG',
  '/images/projects/bmc2.PNG',
  '/images/projects/bmc3.PNG',
  '/images/projects/bmc4.PNG',
  '/images/projects/bmc5.PNG',
  '/images/projects/bmc6.PNG',
  '/images/projects/bmc7.PNG',
  '/images/projects/bmc8.PNG',
  '/images/projects/bmc9.PNG',
  '/images/projects/bmc10.PNG',
  '/images/projects/bmc11.PNG'
];

const Projects = () => {
  const { currentTheme, theme } = useTheme();
  const styles = getThemeStyles(currentTheme);
  const [currentImageIndexes, setCurrentImageIndexes] = useState<{ [key: number]: number }>({
    0: 0,
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0
  });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<{ images?: string[] } | null>(null);
  const [modalImageIndex, setModalImageIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [showSwipeHint, setShowSwipeHint] = useState(true);
  const modalImages = selectedProject?.images;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndexes((prev) => ({
        0: (prev[0] + 1) % secureBackendImages.length,
        1: (prev[1] + 1) % infectedSoulsImages.length,
        2: (prev[2] + 1) % tunisianRiseImages.length,
        3: (prev[3] + 1) % ubcImages.length,
        4: (prev[4] + 1) % loxuryaImages.length,
        5: (prev[5] + 1) % bmcImages.length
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
      description: 'Full-stack gaming forum with secure authentication, real-time commenting, moderation tools, and role-based admin system. Users can register, verify via Gmail OAuth, post, comment, and participate in a secure community.',
      technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Gmail API', 'Nodemailer'],
      features: [
        'SPA frontend with responsive design',
        'Email verification & secure login',
        'Admin roles & moderation tools',
        'Profanity filtering',
        'Rate limiting',
        'Security middleware',
        'Real-time comments and posts'
      ],
      images: secureBackendImages,
      videoUrl: 'https://www.youtube.com/embed/S0bOACxoVXc',
      demoUrl: 'https://forum-infected-souls-frontend.pages.dev/'
    },
    {
      title: 'InfectedSouls Admin Test Portal',
      category: 'Admin Test Platform',
      icon: Shield,
      color: 'from-orange-500 to-red-600',
      description: 'Admin test platform for CS 1.6 Zombie Escape server. High-grade admins review and approve candidates via Gmail-only login.',
      technologies: ['React', 'Firebase Auth', 'Firestore', 'JavaScript'],
      features: [
        'Player Admin Test Submission',
        'Admin Review Panel',
        'Role-Based Access Control',
        'Secure Gmail-only login',
        'Firestore-backed data management'
      ],
      images: infectedSoulsImages,
      videoUrl: null,
      demoUrl: 'https://tntinfectedsouls.pages.dev'
    },
    {
      title: 'Tunisian Rise',
      category: 'Web Platform',
      icon: Globe,
      color: 'from-blue-500 to-cyan-500',
      description: 'A web platform connecting the Tunisian diaspora and local initiatives to foster collaboration, development, and innovation across Tunisia.',
      technologies: ['React', 'Node.js', 'Firebase', 'Firestore', 'MongoDB'],
      features: [
        'Tunisian Diaspora Connection',
        'Community Collaboration',
        'Local Initiatives Support',
        'Innovation Hub'
      ],
      images: tunisianRiseImages,
      videoUrl: null,
      demoUrl: 'https://tunisianrise.org'
    },
    {
      title: 'United Business Community (UBC)',
      category: 'Global Agency Platform',
      icon: Users,
      color: 'from-blue-600 to-cyan-600',
      description: 'Global agency platform connecting companies, businesspeople, and government institutions. Includes enterprise dashboards, consultation tools, and corporate collaboration modules.',
      technologies: ['React', 'Node.js', 'Firebase', 'Tailwind CSS'],
      features: [
        'Corporate dashboards & management tools',
        'Consultation request system',
        'Multi-region support (Vienna, Brussels, Geneva, Tunisia)',
        'Project & investment tracking',
        'Fully responsive design'
      ],
      images: ubcImages,
      videoUrl: 'https://www.youtube.com/embed/YavaEW8azig',
      demoUrl: null,
      comingSoon: false
    },
    {
      title: 'Loxurya',
      category: 'Loxury Platform',
      icon: Car,
      color: 'from-yellow-500 to-orange-500',
      description: 'Full-feature loxury platform built with Angular. Features booking system, dashboards, premium services, and luxury destinations showcase.',
      technologies: ['Angular', 'TypeScript', 'Node.js', 'Express.js', 'Firebase', 'MongoDB', 'RxJS'],
      features: [
        'Fleet & booking management system',
        'Premium service descriptions & concierge',
        'Dashboard for admins and users',
        'Multi-destination showcase',
        'Responsive Angular frontend'
      ],
      images: loxuryaImages,
      videoUrl: 'https://www.youtube.com/embed/PBs-CreWqUk',
      demoUrl: null,
      comingSoon: false,
      underConstruction: true
    },
    {
      title: 'BMC & BMC CLUB',
      category: 'Industrial Parts Platform',
      icon: Package,
      color: 'from-slate-600 to-slate-800',
      description: 'Corporate platform offering vehicle parts, tutorials, and expert support. Includes B2B and B2C divisions, performance parts, and commercial solutions.',
      technologies: ['React', 'Node.js', 'Firebase', 'MongoDB', 'Tailwind CSS'],
      features: [
        'Product catalog & specialized divisions',
        'Tutorials and video guides',
        'AI-powered parts matching system',
        'Admin dashboard for inventory management',
        'Corporate branding & responsive UI'
      ],
      images: bmcImages,
      videoUrl: 'https://www.youtube.com/embed/Xg3I7GHb6rU',
      demoUrl: null,
      comingSoon: false,
      underConstruction: true
    },
    {
      title: 'Face Recognition AI',
      category: 'AI / Machine Learning',
      icon: Brain,
      color: 'from-purple-600 to-pink-600',
      description: 'AI-powered face recognition system with real-time identification. Can be integrated with web or mobile apps for secure authentication or security systems.',
      technologies: ['TensorFlow', 'PyTorch', 'OpenCV', 'Python'],
      features: [
        'Real-time face detection & recognition',
        'Secure data handling',
        'Web/mobile integration possible',
        'Machine learning algorithms'
      ],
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
                    }
                  }}
                >
                  {project.comingSoon ? (
                    <div className={`w-full h-full bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                      <div className="text-center text-white">
                        <Icon size={48} className="mx-auto mb-3 opacity-80" />
                        <p className="text-xl font-bold">Coming Soon</p>
                      </div>
                    </div>
                  ) : project.images ? (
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
                    <div className={`w-full h-full bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                      <Icon size={56} className="text-white/80 group-hover:scale-110 transition-transform duration-500" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300"></div>
                  <div className={`absolute top-4 left-4 p-2 rounded-lg bg-gradient-to-r ${project.color} text-white`}>
                    <Icon size={20} />
                  </div>
                  {project.comingSoon && (
                    <div className="absolute top-4 right-4 px-3 py-1 bg-yellow-500 text-black text-xs font-bold rounded-full">
                      COMING SOON
                    </div>
                  )}
                  {project.underConstruction && !project.comingSoon && (
                    <div className="absolute top-4 right-4 px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
                      UNDER CONSTRUCTION
                    </div>
                  )}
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
                    {!project.comingSoon && project.videoUrl && (
                      <button
                        onClick={() => setSelectedVideo(project.videoUrl)}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors duration-300"
                      >
                        <ExternalLink size={16} />
                        <span className="text-sm font-medium">Video</span>
                      </button>
                    )}
                    {!project.comingSoon && project.demoUrl && project.demoUrl !== '#' && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-300"
                      >
                        <ExternalLink size={16} />
                        <span className="text-sm font-medium">View Live</span>
                      </a>
                    )}
                    {project.comingSoon && (
                      <div className="flex items-center gap-2 px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg font-medium">
                        <span className="text-sm">In Development</span>
                      </div>
                    )}
                    {project.underConstruction && !project.comingSoon && (
                      <div className="flex items-center gap-2 px-4 py-2 bg-orange-100 text-orange-800 rounded-lg font-medium">
                        <span className="text-sm">Under Construction</span>
                      </div>
                    )}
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

          {modalImages && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  const prevIndex = modalImageIndex === 0 ? modalImages.length - 1 : modalImageIndex - 1;
                  setModalImageIndex(prevIndex);
                  setSelectedImage(modalImages[prevIndex]);
                  setShowSwipeHint(false);
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all duration-300 z-20 backdrop-blur-sm"
              >
                <ChevronLeft size={28} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  const nextIndex = (modalImageIndex + 1) % modalImages.length;
                  setModalImageIndex(nextIndex);
                  setSelectedImage(modalImages[nextIndex]);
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

            {modalImages && (
              <>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">
                  {modalImages.map((_, index: number) => (
                    <button
                      key={index}
                      onClick={(e) => {
                        e.stopPropagation();
                        setModalImageIndex(index);
                        setSelectedImage(modalImages[index]);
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
