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
            {/* Profile Image */}
            <div className="relative">
              <div className="w-96 h-96 mx-auto bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-2">
                <img
                  src="https://i.ibb.co/7trj63Hx/portfolioimage.jpg"
                  alt="Ghazi Mefteh"
                  className="w-full h-full object-cover rounded-xl"
                />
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
                I'm a professional Web Developer from Tunisia with a strong interest in
                <span className="font-semibold text-blue-600"> cybersecurity</span>,
                <span className="font-semibold text-cyan-600"> mobile apps</span>, and
                <span className="font-semibold text-blue-600"> modern web technologies</span>.
                I build clean, efficient, and secure solutions. You can call me
                <span className="font-semibold text-blue-600"> Day</span> if it's hard to spell!
              </p>

              <p className="text-gray-700 leading-relaxed text-lg">
                My journey spans from frontend frameworks like Angular and React to backend 
                technologies with Node.js and Express.js. I also dive deep into cybersecurity 
                practices, conducting penetration testing and building secure network infrastructures.
              </p>

              {/* Highlights */}
              <div className="grid grid-cols-1 gap-4 mt-8">
                <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Problem Solver</h4>
                    <p className="text-gray-600 text-sm">Analytical thinking and creative solutions</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-red-50 rounded-lg">
                  <Shield className="text-red-600" size={24} />
                  <div>
                    <h4 className="font-semibold text-gray-800">Security Focused</h4>
                    <p className="text-gray-600 text-sm">Ethical hacking & protection from attacks</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg">
                  <Code className="text-blue-600" size={24} />
                  <div>
                    <h4 className="font-semibold text-gray-800">Full Stack Development</h4>
                    <p className="text-gray-600 text-sm">Modern frameworks & clean code</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-lg">
                  <Smartphone className="text-orange-600" size={24} />
                  <div>
                    <h4 className="font-semibold text-gray-800">Mobile Apps</h4>
                    <p className="text-gray-600 text-sm">React Native & cross-platform development</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-purple-50 rounded-lg">
                  <div className="w-6 h-6 flex items-center justify-center bg-purple-600 rounded text-white text-xs font-bold">API</div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Backend Systems</h4>
                    <p className="text-gray-600 text-sm">APIs & database architecture</p>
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