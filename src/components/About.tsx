import React, { useState, useEffect } from 'react';
import { TEAM } from '../data';
import { Shield, Sparkles, Target, Compass, Linkedin, Mail } from 'lucide-react';

export default function About() {
  const [team, setTeam] = useState(TEAM);

  useEffect(() => {
    const updatedTeam = TEAM.map(member => {
      const saved = localStorage.getItem(`custom_img_${member.id}`);
      return saved ? { ...member, image: saved } : member;
    });
    setTeam(updatedTeam);
  }, []);

  const values = [
    {
      icon: Shield,
      title: 'Radical Integrity',
      desc: 'We publish clean tracking data, transparent performance outcomes, and direct tactical diagnostics without sugarcoating.'
    },
    {
      icon: Target,
      title: 'Topical Authority',
      desc: 'We bypass shallow shortcuts. We build real, sustained structural dominance through comprehensive topical maps and semantic content.'
    },
    {
      icon: Compass,
      title: 'Absolute Craft',
      desc: 'Our layouts, visual hooks, copy structures, and database applications are engineered at the absolute peak of digital standards.'
    }
  ];

  return (
    <div className="bg-[#0B0B0B] py-24 px-4 relative overflow-hidden">
      
      {/* Background Ornaments */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#D4AF37]/2 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/2 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-5 flex flex-col space-y-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-[10px] font-mono tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
                OUR CORPORATE LEGACY
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-extralight text-white tracking-tight leading-[1.1]">
              A Culture of <br />
              <span className="italic font-light text-[#D4AF37]">Uncompromised</span> Growth.
            </h2>
          </div>
          <div className="lg:col-span-7 text-gray-400 font-sans text-base leading-relaxed space-y-6">
            <p>
              Founded in 2018, Blackstone Marketing Agency was established to dismantle standard, conveyor-belt agency operations. We believe modern luxury, corporate, and e-commerce brands deserve mathematical advertising structures and elegant website design — not generic templates and recycled performance strategies.
            </p>
            <p>
              We function as an elite, high-touch marketing unit. We limit our active client roster to twenty partners at any given time. This ensures our core strategists, creative directors, and performance managers actively analyze and optimize your specific accounts daily, driving maximum scaling yield.
            </p>
          </div>
        </div>

        {/* Mission, Vision, and Values Block */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {values.map((val, i) => {
            const Icon = val.icon;
            return (
              <div 
                key={i} 
                className="bg-[#121212]/40 border border-white/5 rounded-none p-8 hover:border-[#D4AF37]/30 transition-all duration-300 relative group shadow-2xl"
              >
                <div className="w-12 h-12 rounded-none bg-[#0B0B0B] border border-white/10 flex items-center justify-center mb-6 group-hover:border-[#D4AF37] transition-colors duration-300">
                  <Icon className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <h3 className="font-serif font-light text-xl text-white mb-3">
                  {val.title}
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-sans">
                  {val.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Meet the Team Section */}
        <div className="border-t border-white/10 pt-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 border border-white/10 bg-black/40 mb-6">
              <span className="text-[9px] font-mono tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
                EXECUTIVE OFFICERS
              </span>
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extralight text-white mb-4 tracking-tight">
              The Minds Behind the <span className="italic text-[#D4AF37]">Dominance</span>
            </h3>
            <p className="text-gray-400 font-sans text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              Our directors combine digital engineering, luxury aesthetics, and performance marketing to execute campaigns that scale authority.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member) => (
              <div 
                key={member.id} 
                className="bg-[#121212]/30 border border-white/5 rounded-none overflow-hidden group hover:border-[#D4AF37]/20 transition-all duration-300 flex flex-col"
              >
                {/* Photo container */}
                <div className="relative aspect-[4/5] w-full bg-neutral-900 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40" />
                  
                  {/* Social links */}
                  <div className="absolute bottom-4 left-4 flex space-x-2">
                    {member.socials.linkedin && (
                      <a 
                        href={member.socials.linkedin} 
                        className="w-8 h-8 rounded-none bg-black border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all duration-200"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                    {member.socials.email && (
                      <a 
                        href={`mailto:${member.socials.email}`} 
                        className="w-8 h-8 rounded-none bg-black border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all duration-200"
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Info block */}
                <div className="p-6 flex flex-col flex-grow border-t border-white/5">
                  <h4 className="font-serif font-light text-xl text-white">
                    {member.name}
                  </h4>
                  <span className="text-[10px] font-mono uppercase text-[#D4AF37] tracking-widest mt-1 mb-3 block">
                    {member.role}
                  </span>
                  <p className="text-gray-400 text-xs sm:text-sm font-sans leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
