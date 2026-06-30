import React, { useState } from 'react';
import { FAQS } from '../data';
import { Sparkles, Plus, Minus, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-[#0B0B0B] py-24 px-4 relative overflow-hidden">
      
      {/* Background glow ornament */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#D4AF37]/2 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 border border-white/10 bg-black/40 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[9px] font-mono tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
              TRANSPARENCY & PROTOCOLS
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extralight text-white mb-4 tracking-tight">
            Frequently Asked <span className="italic font-light text-[#D4AF37]">Questions</span>
          </h2>
          <p className="text-gray-400 font-sans text-sm sm:text-base leading-relaxed">
            Direct answers regarding our pricing schedules, campaign timelines, standard execution processes, and premium technical support channels.
          </p>
        </div>

        {/* Accordion Blocks */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`bg-[#121212]/30 border rounded-none overflow-hidden transition-all duration-300 ${
                  isOpen ? 'border-[#D4AF37]/30' : 'border-white/5'
                }`}
              >
                {/* Header Toggle */}
                <button
                  id={`faq-toggle-${idx}`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full text-left p-6 flex items-center justify-between text-white hover:text-[#D4AF37] transition-colors focus:outline-none cursor-pointer"
                >
                  <div className="flex items-center space-x-3.5 pr-4">
                    <HelpCircle className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                    <span className="font-serif font-light text-base sm:text-lg leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <div className="w-6 h-6 rounded-none border border-white/10 flex items-center justify-center flex-shrink-0 bg-black text-gray-400">
                    {isOpen ? <Minus className="w-3 h-3 text-[#D4AF37]" /> : <Plus className="w-3 h-3" />}
                  </div>
                </button>

                {/* Answer block */}
                {isOpen && (
                  <div className="px-6 pb-6 pt-0 border-t border-white/5 bg-black/20" id={`faq-answer-${idx}`}>
                    <p className="text-gray-400 font-sans text-xs sm:text-sm leading-relaxed pt-5 pl-8">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
