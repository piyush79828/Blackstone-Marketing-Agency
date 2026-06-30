import React, { useState, useEffect } from 'react';
import { PORTFOLIO, PortfolioItem } from '../data';
import { Sparkles, TrendingUp, CheckCircle, ArrowRight, Eye, ChevronRight } from 'lucide-react';

export default function Portfolio() {
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(PORTFOLIO);
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    const updated = PORTFOLIO.map(item => {
      const saved = localStorage.getItem(`custom_img_${item.id}`);
      return saved ? { ...item, image: saved } : item;
    });
    setPortfolio(updated);
    setActiveItem(updated[0] || null);
  }, []);

  return (
    <div className="bg-[#0B0B0B] py-24 px-4 relative overflow-hidden">
      
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/1.5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 border border-white/10 bg-black/40 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[9px] font-mono tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
              CASE ARCHIVES & YIELD RESULTS
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extralight text-white mb-4 tracking-tight">
            Our Proof is <span className="italic font-light text-[#D4AF37]">Mathematical</span>.
          </h2>
          <p className="text-gray-400 font-sans text-sm sm:text-base leading-relaxed">
            We do not focus on clicks; we focus on corporate revenue growth. Review three of our high-impact performance and creative optimization campaigns below.
          </p>
        </div>

        {/* Master Portfolio Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Selection List */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <span className="text-[10px] font-mono text-gray-500 tracking-widest uppercase font-bold px-1 mb-2 block">
              CHOOSE CASE STUDIED:
            </span>
            {portfolio.map((item) => (
              <button
                key={item.id}
                id={`portfolio-select-${item.id}`}
                onClick={() => setActiveItem(item)}
                className={`w-full text-left p-5 rounded-none border transition-all duration-300 flex flex-col space-y-2 cursor-pointer ${
                  activeItem?.id === item.id
                    ? 'bg-[#121212] border-[#D4AF37]/45 shadow-[0_4px_30px_rgba(0,0,0,0.4)]'
                    : 'bg-[#121212]/10 border-white/5 hover:border-white/10'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-wider">
                    {item.category}
                  </span>
                  {activeItem?.id === item.id && <ChevronRight className="w-4 h-4 text-[#D4AF37]" />}
                </div>
                <h3 className="font-serif font-light text-base text-white group-hover:text-[#D4AF37] transition-colors line-clamp-1">
                  {item.client}
                </h3>
                <span className="text-[10px] font-mono text-gray-400 bg-black/40 px-2.5 py-1 rounded-none w-fit border border-white/5">
                  {item.metrics}
                </span>
              </button>
            ))}
          </div>

          {/* Right Column: Case Details */}
          {activeItem && (
            <div 
              id="portfolio-case-details"
              className="lg:col-span-8 bg-[#121212]/30 border border-white/5 rounded-none p-6 sm:p-8 space-y-8 shadow-[0_4px_30px_rgba(0,0,0,0.5)] transition-all duration-500"
            >
              
              {/* Cover Photo & Metric Hero */}
              <div className="relative aspect-video w-full rounded-none overflow-hidden border border-white/5 group">
                <img 
                  src={activeItem.image} 
                  alt={activeItem.title} 
                  className="w-full h-full object-cover brightness-100 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-40" />
                
                {/* Metric Badge */}
                <div className="absolute bottom-6 left-6 bg-[#0B0B0B] border border-[#D4AF37] px-5 py-3 rounded-none flex flex-col space-y-1 shadow-2xl">
                  <span className="text-[9px] font-mono tracking-widest uppercase text-[#D4AF37]">
                    KEY OUTCOME METRIC
                  </span>
                  <span className="font-serif font-light text-xl sm:text-2xl text-white">
                    {activeItem.metrics}
                  </span>
                </div>
              </div>

              {/* Text Meta */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="text-[9px] font-mono text-[#D4AF37] uppercase tracking-widest bg-black border border-[#D4AF37]/25 px-2.5 py-1 rounded-none">
                    {activeItem.category}
                  </span>
                  <span className="text-xs text-gray-500 font-sans">
                    Partner Client: {activeItem.client}
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-extralight tracking-tight text-white leading-tight">
                  {activeItem.title}
                </h3>
                <p className="text-gray-400 font-sans text-sm sm:text-base leading-relaxed">
                  {activeItem.description}
                </p>
              </div>

              {/* Before and After Panel */}
              {activeItem.beforeAfter && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-white/10 pt-6">
                  <div className="bg-red-500/5 border border-red-500/10 rounded-none p-4 flex flex-col space-y-1">
                    <span className="text-[9px] font-mono text-red-400 uppercase tracking-widest font-semibold">
                      PREVIOUS STATE (BEFORE)
                    </span>
                    <p className="text-gray-400 text-xs sm:text-sm font-sans">
                      {activeItem.beforeAfter.before}
                    </p>
                  </div>
                  <div className="bg-green-500/5 border border-green-500/10 rounded-none p-4 flex flex-col space-y-1">
                    <span className="text-[9px] font-mono text-green-400 uppercase tracking-widest font-semibold">
                      OPTIMIZED STATE (AFTER)
                    </span>
                    <p className="text-gray-300 text-xs sm:text-sm font-sans font-medium">
                      {activeItem.beforeAfter.after}
                    </p>
                  </div>
                </div>
              )}

              {/* Core Deliverables list */}
              <div className="space-y-4 border-t border-white/10 pt-6">
                <span className="text-[10px] font-mono text-gray-500 tracking-widest uppercase font-bold block">
                  STRATEGIC ACTIONS TAKEN:
                </span>
                <div className="space-y-3">
                  {activeItem.results.map((res, i) => (
                    <div key={i} className="flex items-start space-x-3">
                      <div className="w-5 h-5 rounded-none bg-[#D4AF37]/10 border border-[#D4AF37]/25 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-[9px] font-mono text-[#D4AF37] font-bold">{i+1}</span>
                      </div>
                      <p className="text-gray-300 font-sans text-xs sm:text-sm leading-relaxed">
                        {res}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
