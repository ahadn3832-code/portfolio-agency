import React from 'react';

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-linear-to-br from-slate-900 via-slate-950 to-black text-white py-16">
      {/* Animated background particles */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-2 h-2 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.1s]"></div>
        <div className="absolute top-20 right-20 w-3 h-3 bg-purple-400 rounded-full animate-ping [animation-delay:0.3s]"></div>
        <div className="absolute bottom-20 left-1/4 w-1 h-1 bg-blue-400 rounded-full animate-pulse [animation-delay:0.5s]"></div>
      </div>
      <div className="relative max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black bg-linear-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent drop-shadow-2xl mb-4 animate-float">
            Creovate Studio
          </h2>
          <p className="text-1xl text-gray-300 max-w-lg mx-auto leading-relaxed">
            Everything you need to bring your vision to life.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div className="group">
            <h3 className="text-2xl font-bold mb-6 bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent group-hover:scale-105 transition-all duration-300">
              Contact
            </h3>
            <div className="space-y-3">
              <p className="text-gray-400 hover:text-white cursor-pointer transition-colors duration-300 flex items-center gap-2 group-hover:translate-x-2">
                📧 yourname@gmail.com
              </p>
              <p className="text-gray-400 hover:text-white cursor-pointer transition-colors duration-300 flex items-center gap-2 group-hover:translate-x-2">
                📱 +92 300 1234567
              </p>
            </div>
          </div>
          <div className="group">
            <h3 className="text-2xl font-bold mb-6 bg-linear-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent group-hover:scale-105 transition-all duration-300">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-all duration-300 hover:translate-x-2 hover:underline flex items-center gap-2 group-hover:text-cyan-400">
                  🏠 Home
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-all duration-300 hover:translate-x-2 hover:underline flex items-center gap-2 group-hover:text-cyan-400">
                  👤 About
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-all duration-300 hover:translate-x-2 hover:underline flex items-center gap-2 group-hover:text-cyan-400">
                  💼 Portfolio
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-6 bg-linear-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent hover:scale-105 transition-all duration-300">
              Services
            </h3>
            <ul className="space-y-3">
              <li className="text-gray-400 hover:text-emerald-400 cursor-pointer transition-all duration-300 hover:translate-x-2 bg-gray-800/50 px-4 py-2 rounded-lg hover:shadow-lg">
                Web Design
              </li>
              <li className="text-gray-400 hover:text-emerald-400 cursor-pointer transition-all duration-300 hover:translate-x-2 bg-gray-800/50 px-4 py-2 rounded-lg hover:shadow-lg">
                React Development
              </li>
              <li className="text-gray-400 hover:text-emerald-400 cursor-pointer transition-all duration-300 hover:translate-x-2 bg-gray-800/50 px-4 py-2 rounded-lg hover:shadow-lg">
                Tailwind CSS
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-cyan-500/30 pt-8 text-center">
          <p className="text-lg text-gray-400 font-medium animate-fade-in">
            © {new Date().getFullYear()} Creovate Studio. All rights reserved.
          </p>
        </div>
      </div>
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </footer>
  );
};

export default Footer;