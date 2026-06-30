import React from 'react';
import { Sparkles, Check, HelpCircle, ArrowRight } from 'lucide-react';

interface PricingProps {
  setActiveTab: (tab: string) => void;
}

export default function Pricing({ setActiveTab }: PricingProps) {
  const plans = [
    {
      name: 'Starter Program',
      price: '$2,500',
      period: 'month',
      desc: 'Ideal for local operations, professional personal brands, and early startups seeking structural foundations.',
      features: [
        'Social Media Management (1 Platform)',
        'Core Technical & Local SEO Setup',
        'Basic Looker Studio Dashboard',
        'Bi-Weekly Status Reviews',
        'Up to $2k Managed Ad Budget'
      ],
      popular: false,
      cta: 'Request Starter Pitch'
    },
    {
      name: 'Accelerated Growth',
      price: '$5,000',
      period: 'month',
      desc: 'Our flagship plan designed for scaling brands, high-growth e-commerce operations, and competitive corporate setups.',
      features: [
        'Omnichannel Management (3 Platforms)',
        'Advanced Topical Authority Mapping (SEO)',
        'Cinematic Short-Form Video Reels Editing',
        'Full Google & Meta Conversions API Setup',
        'Custom GA4 Event Funnels Tracking',
        'Weekly Accounts Audit Meetings',
        'Up to $15k Managed Ad Budget'
      ],
      popular: true,
      cta: 'Secure Growth Plan'
    },
    {
      name: 'Premium Enterprise',
      price: 'Custom',
      period: 'fixed',
      desc: 'For multi-million dollar companies, industry authorities, and elite platforms seeking fully dedicated performance wings.',
      features: [
        'Complete Digital Department Delegation',
        'Bespoke Next.js/Tailwind Portal Rebuild',
        'High-Authority Editorial Backlink Outreach',
        'Dedicated Creative Studio Team Access',
        'Full CRM & HubSpot Pipe Automations',
        'Dedicated Blackstone Strategic Director',
        'Unbounded Managed Ad Budget'
      ],
      popular: false,
      cta: 'Book Executive Audit'
    }
  ];

  const comparisons = [
    { feature: 'Topical Authority SEO Cluster', starter: 'Basic Map (10 pages)', growth: 'Full Mapping (30 pages)', premium: 'Unbounded Campaigns' },
    { feature: 'Creative Asset Production', starter: 'Graphic Templates Only', growth: '4 Short-Form Reels/mo', premium: 'Unlimited Studio Access' },
    { feature: 'Performance Ads Setup', starter: 'Search or Meta', growth: 'Search + P-Max + Social', premium: 'Unbounded Multichannel' },
    { feature: 'Conversions API Integration', starter: '❌', growth: '✅ Meta & Google CAPI', premium: '✅ Server-Side Tracking' },
    { feature: 'Reporting Dashboard Access', starter: 'Standard Looker Studio', growth: 'Premium Unified Analytics', premium: 'Bespoke Executive Board' },
    { feature: 'Dedicated Slack Support Channel', starter: '❌', growth: '✅ Business Hours', premium: '✅ 24/7 Priority Support' },
  ];

  return (
    <div className="bg-[#0B0B0B] py-24 px-4 relative overflow-hidden">
      
      {/* Radial lights */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-[#D4AF37]/3 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-[#D4AF37]/1.5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 border border-white/10 bg-black/40 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[9px] font-mono tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
              TRANSPARENT VALUE RETENTION
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extralight text-white mb-4 tracking-tight">
            Our Custom Retainer <span className="italic font-light text-[#D4AF37]">Programs</span>
          </h2>
          <p className="text-gray-400 font-sans text-sm sm:text-base leading-relaxed">
            Choose a package that matches your corporate budget and scaling speed, backed by absolute conversion transparency.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-24">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-none border p-8 flex flex-col justify-between relative shadow-[0_4px_30px_rgba(0,0,0,0.45)] transition-all duration-300 ${
                plan.popular 
                  ? 'bg-[#121212] border-[#D4AF37] scale-102 lg:scale-105 z-10' 
                  : 'bg-[#121212]/30 border-white/5 hover:border-white/10'
              }`}
            >
              {/* Popular Tag */}
              {plan.popular && (
                <div className="absolute top-0 right-8 -translate-y-1/2 bg-[#D4AF37] text-[#0B0B0B] font-mono font-bold text-[9px] px-3 py-1 tracking-widest uppercase rounded-none">
                  RECOMMENDED RETAINER
                </div>
              )}

              {/* Package Content */}
              <div>
                <span className="text-gray-400 font-mono text-[9px] uppercase tracking-widest block mb-4">
                  {plan.name}
                </span>
                
                <div className="flex items-baseline mb-4">
                  <span className="font-serif font-light text-4xl sm:text-5xl text-white">
                    {plan.price}
                  </span>
                  {plan.period !== 'fixed' && (
                    <span className="text-gray-500 font-sans text-xs ml-2">/ {plan.period}</span>
                  )}
                </div>

                <p className="text-gray-400 text-xs sm:text-sm font-sans leading-relaxed mb-8">
                  {plan.desc}
                </p>

                {/* Features list */}
                <div className="space-y-4 border-t border-white/5 pt-6 mb-8">
                  <span className="text-[9px] font-mono text-gray-500 tracking-widest uppercase block font-bold">
                    PROGRAM SPECS INCLUDE:
                  </span>
                  <div className="space-y-3">
                    {plan.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start space-x-2.5">
                        <Check className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300 font-sans text-xs sm:text-sm">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Book Button */}
              <button
                id={`pricing-btn-${idx}`}
                onClick={() => setActiveTab('get-started')}
                className={`w-full py-4 rounded-none font-sans font-bold text-xs tracking-widest uppercase hover:scale-[1.01] transition-all duration-300 cursor-pointer flex items-center justify-center space-x-1.5 ${
                  plan.popular
                    ? 'bg-[#D4AF37] text-black hover:bg-white shadow-[0_0_20px_rgba(212,175,55,0.15)]'
                    : 'bg-transparent border border-white/15 hover:border-[#D4AF37] text-white hover:bg-white/5'
                }`}
              >
                <span>{plan.cta}</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </div>
          ))}
        </div>

        {/* Feature Matrix Comparative Block */}
        <div className="border-t border-white/10 pt-20">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h3 className="font-serif text-2xl sm:text-3xl font-extralight text-white mb-2 tracking-tight">
              Compare Retainer Disciplines
            </h3>
            <p className="text-gray-400 font-sans text-sm sm:text-base">
              A comprehensive feature matrix mapping Blackstone capabilities against program structures.
            </p>
          </div>

          <div className="overflow-x-auto rounded-none border border-white/5 bg-[#121212]/30 shadow-2xl">
            <table className="w-full text-left border-collapse font-sans text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/5 bg-black/60 font-mono text-[9px] tracking-widest uppercase text-gray-500">
                  <th className="p-5 font-semibold">Capability</th>
                  <th className="p-5 font-semibold">Starter</th>
                  <th className="p-5 font-semibold">Growth</th>
                  <th className="p-5 font-semibold">Premium</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-gray-300">
                {comparisons.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-white/1 transition-colors">
                    <td className="p-5 font-medium text-white font-serif text-base">{row.feature}</td>
                    <td className="p-5 text-gray-400">{row.starter}</td>
                    <td className="p-5 font-medium text-gray-300">{row.growth}</td>
                    <td className="p-5 text-[#D4AF37] font-semibold">{row.premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
