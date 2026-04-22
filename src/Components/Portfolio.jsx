import React from 'react';
import { Eye, Link, Sparkles, Award } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    {
      title: 'E-Commerce Dashboard',
      description: 'Modern admin panel with real-time analytics and inventory management.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
      tech: ['React', 'Tailwind', 'Node.js'],
      github: '#',
      live: '#',
      stats: { views: '12K', likes: '856' }
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task manager with drag & drop, notifications and teams.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
      tech: ['Next.js', 'Prisma', 'Socket.io'],
      github: '#',
      live: '#',
      stats: { views: '8.5K', likes: '423' }
    },
    {
      title: 'AI Chatbot Interface',
      description: 'Intelligent conversational AI with context memory and multi-language support.',
      image: 'https://www.nibib.nih.gov/sites/default/files/inline-images/AI%20600%20x%20400.jpg',
      tech: ['React', 'OpenAI API', 'TypeScript'],
      github: '#',
      live: '#',
      stats: { views: '15K', likes: '1.2K' }
    },
    {
      title: 'Fitness Tracker',
      description: 'Personalized workout planner with progress tracking and nutrition logs.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&auto=format&fit=crop&q=80',
      tech: ['Vue.js', 'Firebase', 'Chart.js'],
      github: '#',
      live: '#',
      stats: { views: '6.2K', likes: '289' }
    },
    {
      title: 'Portfolio Website',
      description: 'This very portfolio built with React, Tailwind CSS and Framer Motion.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQli1m1Z12SRs2XnfvDVMH09B-8YVsIDGJzxg&s',
      tech: ['React', 'Tailwind', 'Vite'],
      github: '#',
      live: '#',
      stats: { views: '22K', likes: '1.8K' }
    },
    {
      title: 'Weather Dashboard',
      description: 'Real-time weather app with forecasts, maps and location-based alerts.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop&q=80',
      tech: ['Svelte', 'Mapbox', 'Weather API'],
      github: '#',
      live: '#',
      stats: { views: '4.1K', likes: '167' }
    }
  ];

  return (
    <section className="relative overflow-hidden bg-slate-950 py-20 text-white">
      <div className="absolute inset-0 bg-linear-to-br from-purple-900/20 via-slate-950/50 to-pink-900/20"></div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-purple-300 backdrop-blur-sm">
            <Sparkles className="h-4 w-4" />
            Portfolio
          </span>
          <h2 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
            Latest <span className="block bg-linear-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="mt-6 max-w-xl mx-auto text-base leading-7 text-gray-300 md:text-lg">
            Discover my recent work showcasing modern design, cutting-edge technology, and exceptional user experiences.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02]">
              <div className="relative overflow-hidden rounded-2xl mb-6">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"/>
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-purple-400 transition-colors">{project.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{project.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-purple-500/20 px-3 py-1 text-xs font-medium text-purple-300 border border-purple-500/30">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      <span>{project.stats.views}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Award className="h-4 w-4" />
                      <span>{project.stats.likes}</span>
                    </div>
                  </div>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <a
                      href={project.live}
                      className="p-3 rounded-2xl bg-linear-to-r from-purple-600 to-pink-600 text-white hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-purple-500/30"
                      aria-label="Live Demo">
                      <Eye className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-20">
          <button className="group rounded-full bg-linear-to-r from-purple-600 via-pink-600 to-purple-700 px-8 py-4 font-semibold text-white text-lg shadow-2xl hover:scale-105 hover:shadow-purple-500/40 transition-all duration-300">
            View All Projects
            <Link className="h-5 w-5 ml-2 inline opacity-0 group-hover:opacity-100 transition-all duration-300" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;