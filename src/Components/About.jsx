import React from 'react';
import { CheckCircle2, Users, Award, Sparkles } from 'lucide-react';

const About = () => {
  const points = [
    'Modern & responsive design',
    'Clean code & smooth layout',
    'Professional user experience',
    'Mobile friendly structure',
  ];

  return (
    <section className="relative overflow-hidden bg-slate-950 py-20 text-white">
      <div className="absolute inset-0 bg-linear-to-br from-purple-900/30 via-slate-950 to-pink-900/20"></div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-purple-300 backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              About Us
            </span>
            <h2 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
              We Build
              <span className="block bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Beautiful Digital Experiences
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-gray-300 md:text-lg">
              We design and develop high-quality digital experiences that combine strategic thinking, modern design, and advanced technology.
            </p>
            <div className="mt-8 space-y-4">
              {points.map((point, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-purple-400" />
                  <span className="text-gray-200">{point}</span>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <button className="rounded-full bg-linear-to-r from-purple-600 to-pink-600 px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/30">
                Learn More
              </button>
              <button className="rounded-full border border-white/15 bg-white/5 px-6 py-3 font-medium text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/10">
                Contact Us
              </button>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                <Users className="h-6 w-6 text-pink-400" />
                <p className="mt-3 text-2xl font-bold">500+</p>
                <p className="text-sm text-gray-400">Happy Clients</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                <Award className="h-6 w-6 text-purple-400" />
                <p className="mt-3 text-2xl font-bold">120+</p>
                <p className="text-sm text-gray-400">Projects Done</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm col-span-2 sm:col-span-1">
                <Sparkles className="h-6 w-6 text-cyan-400" />
                <p className="mt-3 text-2xl font-bold">7+</p>
                <p className="text-sm text-gray-400">Years Experience</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-linear-to-r from-purple-600 to-pink-600 opacity-20 blur-2xl"></div>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3 shadow-2xl backdrop-blur-sm">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&auto=format&fit=crop&q=80"
                alt="About section"
                className="h-500px w-full rounded-2xl object-cover transition-transform duration-500 hover:scale-105"/>
              <div className="absolute bottom-6 left-6 rounded-2xl border border-white/10 bg-black/40 px-5 py-4 backdrop-blur-md">
                <p className="text-sm text-gray-300">Creative Team</p>
                <p className="mt-1 text-lg font-semibold">Building modern UI/UX</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;