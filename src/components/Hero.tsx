import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Award, Flame, Users, Sparkles } from 'lucide-react';

interface HeroProps {
  setActiveTab: (tab: string) => void;
}

export default function Hero({ setActiveTab }: HeroProps) {
  const stats = [
    { value: '$140M+', label: 'Ad Revenue Managed', desc: 'Sustained Client Scalability' },
    { value: '4.8x', label: 'Average Retainer ROAS', desc: 'Mathematical Creative Funnels' },
    { value: '98.2%', label: 'Executive Retention', desc: 'Uncompromised Support Quality' },
    { value: 'Top 3', label: 'SEO Search Presence', desc: 'Organic Topical Authority' },
  ];

  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center bg-[#0B0B0B] pt-24 pb-16 px-4 overflow-hidden">
      
      {/* Background Radial Lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-radial from-[#D4AF37]/8 via-[#D4AF37]/1 to-transparent rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-48 -right-48 w-96 h-96 bg-[#D4AF37]/3 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-white/2 rounded-full blur-[80px] pointer-events-none" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35" />

      {/* Hero Content */}
      <div className="relative max-w-5xl mx-auto text-center z-10 flex flex-col items-center">
        
        {/* Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full border border-[#D4AF37]/35 bg-black/60 backdrop-blur-md mb-8 shadow-[0_0_15px_rgba(212,175,55,0.05)]"
        >
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span className="text-[10px] font-mono tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
            Elite Corporate Marketing Agency
          </span>
        </motion.div>

        {/* Display Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-5xl sm:text-7xl md:text-8xl font-extralight tracking-tighter text-white leading-[1.05] mb-8 max-w-4xl"
        >
          We Engineer <br />
          <span className="font-black text-white">Digital</span> <span className="italic font-serif font-light text-[#D4AF37]">Dominance.</span>
        </motion.h1>

        {/* Short pitch */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-xl text-gray-400 font-sans text-base sm:text-lg tracking-wide leading-relaxed mb-10"
        >
          Bespoke marketing architectures for elite brands. We combine mathematical acquisition modeling with luxury creative design to cement absolute digital authority.
        </motion.p>

        {/* CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-6 mb-16 w-full justify-center px-4"
        >
          <button
            onClick={() => setActiveTab('get-started')}
            className="w-full sm:w-auto px-10 py-4 bg-[#D4AF37] text-black font-sans font-bold text-xs tracking-[0.2em] uppercase hover:bg-white hover:text-black hover:scale-[1.01] transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.15)] cursor-pointer flex items-center justify-center space-x-2 rounded-none"
          >
            <span>Start Your Project</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
          </button>

          <button
            onClick={() => setActiveTab('portfolio')}
            className="w-full sm:w-auto px-10 py-4 border border-white/20 hover:border-[#D4AF37] bg-transparent text-white font-sans font-bold text-xs tracking-[0.2em] uppercase hover:bg-white/5 transition-all duration-300 cursor-pointer flex items-center justify-center rounded-none"
          >
            View Portfolio
          </button>
        </motion.div>

        {/* Corporate Stats Grid */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full border-t border-white/10 pt-12 text-left"
        >
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col space-y-1">
              <span className="font-serif font-light text-4xl sm:text-5xl text-[#D4AF37] italic">
                {stat.value}
              </span>
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-sans font-bold mt-1">
                {stat.label}
              </span>
              <span className="text-[10px] font-mono text-gray-600">
                {stat.desc}
              </span>
            </div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}
