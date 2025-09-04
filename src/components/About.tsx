import React from 'react';
import { MapPin, Code, Shield, Smartphone } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Profile Image Placeholder */}
            <div className="relative">
              <div className="w-80 h-80 mx-auto bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center">
                <div className="w-72 h-72 bg-white rounded-xl flex items-center justify-center">
                  <div className="text-6xl font-bold text-gray-300">GM</div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-orange-500 text-white p-3 rounded-full">
                <MapPin size={24} />
              </div>
            </div>

            {/* About Content */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-gray-600 mb-4">
                <MapPin size={20} className="text-blue-600" />
                <span className="text-lg">Tunisia</span>
              </div>

              <p className="text-gray-700 leading-relaxed text-lg">
                I'm a passionate Web Developer from Tunisia with a strong interest in 
                <span className="font-semibold text-blue-600"> cybersecurity</span>, 
                <span className="font-semibold text-cyan-600"> mobile apps</span>, and 
                <span className="font-semibold text-blue-600"> modern web technologies</span>.
              </p>

              <p className="text-gray-700 leading-relaxed text-lg">
                I enjoy building clean, efficient, and secure websites, as well as 
                experimenting with backend systems and mobile applications. My goal is 
                to create impactful digital solutions that make a difference.
              </p>

              {/* Highlights */}
              <div className="grid grid-cols-1 gap-4 mt-8">
                <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg">
                  <Code className="text-blue-600" size={24} />
                  <div>
                    <h4 className="font-semibold text-gray-800">Full-Stack Development</h4>
                    <p className="text-gray-600 text-sm">Modern web apps with React, Angular, and Node.js</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-cyan-50 rounded-lg">
                  <Shield className="text-cyan-600" size={24} />
                  <div>
                    <h4 className="font-semibold text-gray-800">Cybersecurity Focus</h4>
                    <p className="text-gray-600 text-sm">Security labs, penetration testing, and secure backend development</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-lg">
                  <Smartphone className="text-orange-600" size={24} />
                  <div>
                    <h4 className="font-semibold text-gray-800">Mobile Development</h4>
                    <p className="text-gray-600 text-sm">React Native apps with modern API integrations</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;