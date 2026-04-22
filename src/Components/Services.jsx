import React, { useState } from 'react';
import {
  Code2,
  Brush,
  Smartphone,
  Search,
  Server,
  Rocket,
  ArrowRight,
} from 'lucide-react';

const services = [
  {
    title: 'Web Development',
    short: 'Modern aur fast websites',
    desc: 'Responsive aur performance-focused websites.',
    icon: <Code2 className="h-5 w-5" />,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000&auto=format&fit=crop&q=80',
    color: 'from-blue-500 to-cyan-400',
  },
  {
    title: 'UI/UX Design',
    short: 'Elegant user interface',
    desc: 'Premium interfaces jo brand value barhayein.',
    icon: <Brush className="h-5 w-5" />,
    image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=1000&auto=format&fit=crop&q=80',
    color: 'from-pink-500 to-rose-400',
  },
  {
    title: 'App Development',
    short: 'Mobile-first experience',
    desc: 'Smooth apps jo har device par perfect chalain.',
    icon: <Smartphone className="h-5 w-5" />,
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1000&auto=format&fit=crop&q=80',
    color: 'from-purple-500 to-indigo-400',
  },
  {
    title: 'SEO Optimization',
    short: 'Better search ranking',
    desc: 'Search visibility ko strong banaya jata hai.',
    icon: <Search className="h-5 w-5" />,
    image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=1000&auto=format&fit=crop&q=80',
    color: 'from-emerald-500 to-teal-400',
  },
  {
    title: 'Backend Solutions',
    short: 'Secure architecture',
    desc: 'Fast aur scalable backend systems.',
    icon: <Server className="h-5 w-5" />,
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1000&auto=format&fit=crop&q=80',
    color: 'from-orange-500 to-amber-400',
  },
  {
    title: 'Brand Growth',
    short: 'Luxury brand strategy',
    desc: 'Creative strategy se brand ko grow karein.',
    icon: <Rocket className="h-5 w-5" />,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1000&auto=format&fit=crop&q=80',
    color: 'from-violet-500 to-fuchsia-400',
  },
];

const Services = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section className="relative overflow-hidden bg-[#050816] py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(168,85,247,0.18),transparent_30%),radial-gradient(circle_at_top_right,rgba(236,72,153,0.16),transparent_28%),radial-gradient(circle_at_bottom,rgba(59,130,246,0.12),transparent_35%)]"></div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm tracking-widest text-purple-300 backdrop-blur-md">
            PREMIUM SERVICES
          </span>
          <h2 className="mt-6 text-4xl font-bold md:text-6xl">
            Luxury Solutions
            <span className="block bg-linear-to-r from-purple-400 via-pink-400 to-cyan-300 bg-clip-text text-transparent font-poppins">
              Built for Growth
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-gray-300">
            Hover par preview image bilkul text ke right side par open hoti hai.
          </p>
        </div>
        <div className="grid gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative">
              <div
                className={`group relative flex items-start gap-4 rounded-3xl border p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 ${
                  hoveredIndex === index
                    ? 'border-white/25 bg-white/10 shadow-2xl shadow-black/30'
                    : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/8'
                }`}>
                <div className={`mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-r ${service.color} text-white shadow-lg shadow-black/30 transition-transform duration-300 group-hover:scale-110`}>
                  {service.icon}
                </div>
                <div className="flex-1 pr-28">
                  <h3 className="text-2xl font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-sm text-purple-300">
                    {service.short}
                  </p>
                  <p className="mt-3 max-w-xl leading-7 text-gray-300">
                    {service.desc}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-sm font-medium text-white/80 transition-colors group-hover:text-white">
                    Explore Service
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
                <div className={`absolute inset-0 bg-linear-to-r ${service.color} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-10 pointer-events-none`}></div>
              </div>
              {hoveredIndex === index && (
                <div className="absolute right-6 top-1/2 z-30 hidden -translate-y-1/2 lg:block">
                  <div className="w-56 overflow-hidden rounded-3xl border border-white/10 bg-[#0b1020] shadow-2xl shadow-black/50">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-36 w-full object-cover"/>
                    <div className={`bg-linear-to-r ${service.color} px-4 py-3`}>
                      <p className="text-sm font-semibold text-white">
                        {service.title}
                      </p>
                      <p className="text-xs text-white/80">
                        Hover Preview
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;