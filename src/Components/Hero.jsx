import React, { useState } from 'react';
import { ArrowRight, Star, Zap, Shield } from 'lucide-react';

const Hero = () => {
  const [_, setIsMounted] = useState(false);

  const features = [
    {
      title: 'Lightning Fast',
      description: 'Experience blazing fast performance with our optimized infrastructure',
      icon: <Zap className="w-8 h-8" key="zap-icon" />,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Premium Quality',
      description: 'Top-notch quality standards that exceed your expectations every time',
      icon: <Star className="w-8 h-8" key="star-icon" />,
      image: 'https://www.shutterstock.com/image-photo/modern-web-development-concept-featuring-260nw-2733494467.jpg',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Secure & Safe',
      description: 'Enterprise-grade security to keep your data protected 24/7',
      icon: <Shield className="w-8 h-8" key="shield-icon" />,
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&h=300&fit=crop',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <section className="relative min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 animate-blob rounded-full bg-purple-500 mix-blend-multiply blur-3xl opacity-20"></div>
        <div className="absolute -bottom-40 -left-40 h-80 w-80 animate-blob animation-delay-2000 rounded-full bg-cyan-500 mix-blend-multiply blur-3xl opacity-20"></div>
        <div className="absolute left-1/2 top-1/2 h-80 w-80 animate-blob animation-delay-4000 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500 mix-blend-multiply blur-3xl opacity-20"></div>
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        {/* Hero Content */}
        <div className="mb-16 text-center">
          <h1 className="mb-6 text-5xl font-bold font-poppins text-white md:text-7xl">
            Build Something
            <span className="block bg-linear-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              Extraordinary
            </span>
          </h1>
          <p className="mx-auto mb-8 max-w-3xl text-xl font-poppins text-gray-300">
            Create stunning digital experiences with our cutting-edge platform.
            Everything you need to bring your vision to life.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <button className="group flex items-center justify-center gap-2 bg-linear-to-r from-purple-600 to-pink-600 px-8 py-4 text-lg font-semibold text-white rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50">
              Get Started Now
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
            <button className="border border-white/20 bg-white/10 px-8 py-4 text-lg font-semibold text-white rounded-full backdrop-blur-sm transition-all duration-300 hover:bg-white/20">
              Learn More
            </button>
          </div>
        </div>
        {/* Feature Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={`feature-card-${index}`}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-3 hover:border-white/20 hover:shadow-2xl">
              {/* Card Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"/>
                <div className={`absolute inset-0 bg-linear-to-t ${feature.color} opacity-20 transition-opacity duration-500 group-hover:opacity-40`}></div>
              </div>
              {/* Card Content */}
              <div className="p-6">
                <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-linear-to-r text-white transition-transform duration-300 ${feature.color} group-hover:scale-110`}>
                  {feature.icon}
                </div>
                <h3 className="mb-3 text-2xl font-bold text-white transition-all duration-300 group-hover:bg-linear-to-r group-hover:bg-clip-text group-hover:text-transparent group-hover:from-purple-400 group-hover:to-pink-400">
                  {feature.title}
                </h3>
                <p className="leading-relaxed text-gray-400">
                  {feature.description}
                </p>
                {/* Hover Arrow */}
                <div className="mt-4 flex items-center bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text font-semibold opacity-0 text-transparent transition-all duration-300 group-hover:opacity-100">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </div>
              {/* Glow Effect */}
              <div className={`absolute inset-0 bg-linear-to-r ${feature.color} opacity-0 transition-opacity duration-500 group-hover:opacity-10 pointer-events-none`}></div>
            </div>
          ))}
        </div>
        {/* Stats Section */}
        <div className="mt-20 grid gap-8 grid-cols-2 md:grid-cols-4">
          {[
            { value: '10K+', label: 'Active Users' },
            { value: '99.9%', label: 'Uptime' },
            { value: '50+', label: 'Features' },
            { value: '24/7', label: 'Support' }
          ].map((stat, index) => (
            <div key={`stat-${index}`} className="text-center">
              <div className="mb-2 text-4xl font-bold bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text md:text-5xl text-transparent">
                {stat.value}
              </div>
              <div className="font-medium text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Global CSS for keyframe animations */}
      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
};

export default Hero;