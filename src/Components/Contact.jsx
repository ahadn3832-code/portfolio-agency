import React from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  Clock,
  Sparkles,
} from 'lucide-react';

const Contact = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-20 text-white">
      <div className="absolute inset-0 bg-linear-to-br from-cyan-900/20 via-slate-950 to-purple-900/20"></div>
      <div className="absolute left-10 top-10 h-24 w-24 rounded-full bg-cyan-500/10 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 h-32 w-32 rounded-full bg-purple-500/10 blur-3xl animate-pulse"></div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-cyan-300 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-white/10">
            <MessageCircle className="h-4 w-4" />
            Contact Us
          </span>
          <h2 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
            Let’s Build Something
            <span className="block bg-linear-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Amazing Together
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-300 md:text-1xl text-md">
            Have a project in mind or want to say hello? Fill out the form and I’ll get back to you as soon as possible.
          </p>
        </div>
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-cyan-500/10">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-cyan-300 animate-pulse" />
              <h3 className="text-2xl font-semibold">Send a Message</h3>
            </div>
            <p className="mt-2 text-gray-400">
              I usually reply within 24 hours.
            </p>
            <form className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none transition-all duration-300 ease-out placeholder:text-gray-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 hover:border-cyan-300/50"/>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none transition-all duration-300 ease-out placeholder:text-gray-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 hover:border-cyan-300/50"/>
              </div>
              <input
                type="text"
                placeholder="Subject"
                className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none transition-all duration-300 ease-out placeholder:text-gray-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 hover:border-cyan-300/50"/>
              <textarea
                rows="6"
                placeholder="Write your message..."
                className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none transition-all duration-300 ease-out placeholder:text-gray-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 hover:border-cyan-300/50"></textarea>
              <button
                type="submit"
                className="group inline-flex items-center gap-2 rounded-full bg-linear-to-r from-cyan-500 to-purple-600 px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/30 active:scale-95">
                Send Message
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              </button>
            </form>
          </div>
          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-purple-500/10">
              <h3 className="text-2xl font-semibold">Contact Information</h3>
              <p className="mt-2 text-gray-400">
                Reach out through any of these ways.
              </p>
              <div className="mt-8 space-y-5">
                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/40 p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-slate-900/60 hover:border-cyan-400/30">
                  <div className="rounded-2xl bg-cyan-500/20 p-3 transition-transform duration-300 group-hover:scale-110">
                    <Mail className="h-5 w-5 text-cyan-300" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <p className="font-medium">yourname@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/40 p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-slate-900/60 hover:border-purple-400/30">
                  <div className="rounded-2xl bg-purple-500/20 p-3">
                    <Phone className="h-5 w-5 text-purple-300" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Phone</p>
                    <p className="font-medium">+92 300 1234567</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/40 p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-slate-900/60 hover:border-pink-400/30">
                  <div className="rounded-2xl bg-pink-500/20 p-3">
                    <MapPin className="h-5 w-5 text-pink-300" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Location</p>
                    <p className="font-medium">Karachi, Sindh, Pakistan</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/40 p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-slate-900/60 hover:border-emerald-400/30">
                  <div className="rounded-2xl bg-emerald-500/20 p-3">
                    <Clock className="h-5 w-5 text-emerald-300" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Response Time</p>
                    <p className="font-medium">Within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-linear-to-r from-cyan-500/10 to-purple-500/10 p-8 backdrop-blur-sm transition-all duration-500 hover:scale-[1.01] hover:shadow-2xl hover:shadow-cyan-500/10">
              <h3 className="text-xl font-semibold">Let’s work together</h3>
              <p className="mt-3 text-gray-300">
                Perfect for portfolio, business website, or freelance projects.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;