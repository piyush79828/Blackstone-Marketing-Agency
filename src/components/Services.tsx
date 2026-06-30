import React, { useState } from 'react';
import { SERVICES, CATEGORIES, Service } from '../data';
import { Sparkles, ArrowRight, Check, HelpCircle, X, Calendar } from 'lucide-react';

interface ServicesProps {
  setActiveTab: (tab: string) => void;
}

export default function Services({ setActiveTab }: ServicesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const filteredServices = selectedCategory === 'all' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === selectedCategory);

  return (
    <div className="bg-[#0B0B0B] py-24 px-4 relative overflow-hidden">
      
      {/* Background radial highlight */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#D4AF37]/2.5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 border border-white/10 bg-black/40 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[9px] font-mono tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
              OUR DEPLOYABLE SERVICES
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extralight text-white mb-4 tracking-tight">
            High-Performance <span className="italic font-light text-[#D4AF37]">Tactical</span> Portfolios
          </h2>
          <p className="text-gray-400 font-sans text-sm sm:text-base leading-relaxed">
            We operate across four major marketing domains to build seamless lead acquisitions, brand authority setups, and custom website architectures.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            id="filter-all"
            onClick={() => setSelectedCategory('all')}
            className={`px-5 py-2.5 rounded-none text-[10px] font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer border ${
              selectedCategory === 'all'
                ? 'bg-[#D4AF37] text-black border-[#D4AF37] font-bold'
                : 'bg-black/40 text-gray-400 border-white/10 hover:border-[#D4AF37]/30 hover:text-white'
            }`}
          >
            All Disciplines ({SERVICES.length})
          </button>
          {Object.entries(CATEGORIES).map(([key, value]) => {
            const count = SERVICES.filter(s => s.category === key).length;
            return (
              <button
                key={key}
                id={`filter-${key}`}
                onClick={() => setSelectedCategory(key)}
                className={`px-5 py-2.5 rounded-none text-[10px] font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer border ${
                  selectedCategory === key
                    ? 'bg-[#D4AF37] text-black border-[#D4AF37] font-bold'
                    : 'bg-black/40 text-gray-400 border-white/10 hover:border-[#D4AF37]/30 hover:text-white'
                }`}
              >
                {value} ({count})
              </button>
            );
          })}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredServices.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                onClick={() => setSelectedService(service)}
                className="bg-[#121212]/30 border border-white/5 rounded-none p-6 hover:border-[#D4AF37]/30 transition-all duration-300 group cursor-pointer flex flex-col justify-between shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
              >
                <div>
                  {/* Icon container */}
                  <div className="w-10 h-10 rounded-none bg-[#0B0B0B] border border-white/10 flex items-center justify-center mb-5 group-hover:border-[#D4AF37]/45 transition-colors duration-300">
                    <Icon className="w-5 h-5 text-gray-500 group-hover:text-[#D4AF37] transition-colors duration-300" />
                  </div>
                  
                  {/* Title & Description */}
                  <h3 className="font-serif font-light text-lg text-white mb-2 tracking-wide group-hover:text-[#D4AF37] transition-colors duration-200">
                    {service.name}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm font-sans leading-relaxed mb-6 line-clamp-3">
                    {service.shortDesc}
                  </p>
                </div>

                {/* Learn more trigger */}
                <div className="flex items-center space-x-1.5 text-[10px] font-mono tracking-widest text-[#D4AF37] group-hover:translate-x-1 transition-transform duration-300">
                  <span>DEPLOY SPECS</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Service Modal */}
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto">
            <div 
              className="bg-[#121212] border border-white/10 rounded-none max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-2xl relative flex flex-col"
              id="service-modal"
            >
              
              {/* Modal Header */}
              <div className="sticky top-0 bg-[#121212] border-b border-white/5 px-6 py-4 flex items-center justify-between z-10">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-none border border-white/10 flex items-center justify-center bg-black">
                    {React.createElement(selectedService.icon, { className: "w-5 h-5 text-[#D4AF37]" })}
                  </div>
                  <div>
                    <h3 className="font-serif font-light text-xl text-white">
                      {selectedService.name}
                    </h3>
                    <span className="text-[9px] font-mono text-[#D4AF37] uppercase tracking-[0.2em]">
                      {CATEGORIES[selectedService.category]}
                    </span>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedService(null)}
                  className="p-2 rounded-none text-gray-500 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 sm:p-8 space-y-8">
                
                {/* Description */}
                <div className="space-y-3">
                  <span className="text-[10px] font-mono text-gray-500 tracking-[0.25em] uppercase font-bold block">
                    Strategic Overview
                  </span>
                  <p className="text-gray-300 font-sans text-sm sm:text-base leading-relaxed">
                    {selectedService.fullDesc}
                  </p>
                </div>

                {/* Benefits */}
                <div className="space-y-4">
                  <span className="text-[10px] font-mono text-gray-500 tracking-[0.25em] uppercase font-bold block">
                    Key Yield Objectives
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {selectedService.benefits.map((benefit, idx) => (
                      <div key={idx} className="bg-black/30 border border-white/5 rounded-none p-4 flex items-start space-x-3">
                        <div className="w-5 h-5 rounded-none bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-[#D4AF37]" />
                        </div>
                        <p className="text-gray-300 text-xs sm:text-sm font-sans leading-relaxed">
                          {benefit}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-4">
                  <span className="text-[10px] font-mono text-gray-500 tracking-[0.25em] uppercase font-bold block">
                    Standard Deliverables & Features
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedService.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center space-x-2.5">
                        <Check className="w-4 h-4 text-[#D4AF37]" />
                        <span className="text-gray-300 font-sans text-xs sm:text-sm">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* FAQs */}
                {selectedService.faqs && selectedService.faqs.length > 0 && (
                  <div className="space-y-4 border-t border-white/5 pt-6">
                    <span className="text-[10px] font-mono text-gray-500 tracking-[0.25em] uppercase font-bold block">
                      Common Queries
                    </span>
                    <div className="space-y-4">
                      {selectedService.faqs.map((faq, idx) => (
                        <div key={idx} className="bg-black/20 rounded-none p-4 border border-white/5">
                          <div className="flex items-center space-x-2 mb-2">
                            <HelpCircle className="w-4 h-4 text-[#D4AF37]" />
                            <h4 className="text-xs sm:text-sm font-serif font-light text-white">
                              {faq.question}
                            </h4>
                          </div>
                          <p className="text-gray-400 text-xs sm:text-sm font-sans leading-relaxed pl-6">
                            {faq.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>

              {/* Modal Footer */}
              <div className="sticky bottom-0 bg-[#121212] border-t border-white/5 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 z-10">
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                    INVESTMENT STANDARD
                  </span>
                  <span className="text-white font-serif font-light text-lg">
                    {selectedService.price || 'Bespoke Corporate Retainer'}
                  </span>
                </div>
                
                <div className="flex space-x-3">
                  <button
                    onClick={() => {
                      setSelectedService(null);
                      setActiveTab('get-started');
                    }}
                    className="flex-1 sm:flex-initial px-6 py-3 rounded-none bg-[#D4AF37] text-black font-sans text-xs tracking-widest uppercase font-bold hover:bg-white transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Free Consult</span>
                  </button>
                  <button
                    onClick={() => {
                      setSelectedService(null);
                      setActiveTab('contact');
                    }}
                    className="flex-1 sm:flex-initial px-6 py-3 rounded-none border border-white/20 bg-transparent text-white font-sans text-xs tracking-widest uppercase font-bold hover:bg-white/5 transition-all duration-300"
                  >
                    Send Query
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
