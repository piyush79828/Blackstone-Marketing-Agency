import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import Blog from './components/Blog';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import LeadGenerator from './components/LeadGenerator';
import Admin from './components/Admin';
import CurrencyConverter from './components/CurrencyConverter';
import { seedBlogsIfEmpty, db } from './lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

import { 
  Sparkles, 
  ArrowRight, 
  MessageSquare, 
  Send, 
  X, 
  Linkedin, 
  Instagram, 
  Facebook, 
  Youtube, 
  Check,
  ChevronLeft,
  ChevronRight,
  Phone
} from 'lucide-react';
import { TESTIMONIALS } from './data';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  // Testimonials Slider State
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [testimonials, setTestimonials] = useState(TESTIMONIALS);

  // Load dynamically custom image edits on mount or tab change
  useEffect(() => {
    const updated = TESTIMONIALS.map(t => {
      const savedImg = localStorage.getItem(`custom_img_${t.id}`);
      return savedImg ? { ...t, image: savedImg } : t;
    });
    setTestimonials(updated);
  }, [activeTab]);

  // Floating Chat Widget State
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'agent'; text: string }>>([
    { sender: 'agent', text: 'Welcome to Blackstone. I am your automated executive assistant. How can we optimize your digital acquisition today?' }
  ]);
  const [chatInput, setChatInput] = useState('');

  // Newsletter Form State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Auto-seed database with blogs on launch
  useEffect(() => {
    seedBlogsIfEmpty();
  }, []);

  // Scroll to top when tab shifts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const handleTestimonialNext = () => {
    setTestimonialIdx((prev) => (prev + 1) % testimonials.length);
  };

  const handleTestimonialPrev = () => {
    setTestimonialIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const submitNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    try {
      await addDoc(collection(db, 'newsletter'), {
        email: newsletterEmail,
        subscribedAt: serverTimestamp()
      });
      setNewsletterSuccess(true);
      setNewsletterEmail('');
    } catch (err) {
      console.error("Newsletter submission error:", err);
    }
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput.trim();
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');

    // Dynamic responses based on context
    setTimeout(() => {
      let reply = "Thank you. Our director, Alexander Sterling, will review this request. You can also generate a complete strategic blueprint for free using our 'Free AI Strategy' button at the top.";
      const msgLower = userMsg.toLowerCase();
      if (msgLower.includes('pricing') || msgLower.includes('cost') || msgLower.includes('how much')) {
        reply = "We offer Starter Retainers at $2,500/mo, and our Flagship Accelerated Growth Retainer at $5,000/mo. I can direct you to our pricing section, or you can book an audit with us.";
      } else if (msgLower.includes('seo') || msgLower.includes('search') || msgLower.includes('google')) {
        reply = "Blackstone SEO leverages semantic topical authority modeling. This ensures your site ranks organically for high-intent keywords. Would you like us to audit your SEO?";
      } else if (msgLower.includes('phone') || msgLower.includes('contact') || msgLower.includes('call')) {
        reply = "You can call us directly at 7982829840, or schedule a strategy Zoom call using our Booking form.";
      }

      setChatMessages(prev => [...prev, { sender: 'agent', text: reply }]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white flex flex-col justify-between selection:bg-[#D4AF37] selection:text-[#0B0B0B]">
      
      {/* Navbar always locked at top */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Renderers */}
      <main className="flex-grow pt-20">
        
        {activeTab === 'home' && (
          <div className="space-y-0" id="home-view">
            
            {/* Cinematic Hero */}
            <Hero setActiveTab={setActiveTab} />

            {/* Corporate Intro section */}
            <section className="bg-black py-20 px-4 border-t border-b border-white/5">
              <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-4 flex items-center space-x-2">
                  <div className="w-1 h-12 bg-[#D4AF37]" />
                  <span className="font-serif font-extralight text-xl sm:text-2xl text-white tracking-widest uppercase">
                    THE BLACKSTONE DISCIPLINE
                  </span>
                </div>
                <div className="md:col-span-8 text-gray-400 font-sans text-sm sm:text-base leading-relaxed">
                  We reject the conveyor-belt tactics of standard marketing agencies. Blackstone was built to provide customized, mathematical advertising architectures, bespoke corporate designs, and deep-funnel search engine optimization for clients who require absolute digital dominance.
                </div>
              </div>
            </section>

            {/* Why Choose Us & Process Section */}
            <section className="bg-[#0B0B0B] py-24 px-4 relative">
              <div className="max-w-7xl mx-auto space-y-16">
                
                {/* Process Header */}
                <div className="text-center max-w-2xl mx-auto">
                  <div className="inline-flex items-center space-x-2 px-4 py-1.5 border border-white/10 bg-black/40 mb-6">
                    <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span className="text-[9px] font-mono tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">METHODICAL FLOWS</span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-4xl font-extralight text-white tracking-tight">
                    Our Four-Stage Scaling <span className="italic font-light text-[#D4AF37]">Framework</span>
                  </h2>
                </div>

                {/* 4 Steps grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {[
                    { title: '1. Strategic Audit', desc: 'We construct a multi-page topical search map and audit your pixel configurations and conversion funnels.' },
                    { title: '2. Asset Architecture', desc: 'Our design house drafts luxury, bespoke web assets and produces conversion-focused video hooks.' },
                    { title: '3. Performance Launch', desc: 'We deploy hyper-targeted paid campaigns and semantic search clusters with automated tracking.' },
                    { title: '4. Optimization & Scale', desc: 'We analyze GA4 multi-touch funnels in real-time, scaling budgets to maximize client conversion yield.' }
                  ].map((step, idx) => (
                    <div key={idx} className="bg-[#121212]/30 border border-white/5 rounded-none p-6 hover:border-[#D4AF37]/30 transition-all">
                      <h4 className="font-serif font-light text-lg text-white mb-2">{step.title}</h4>
                      <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  ))}
                </div>

              </div>
            </section>

            {/* Mini Services preview */}
            <section className="bg-[#121212]/10 py-20 px-4 border-t border-b border-white/5">
              <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-10">
                <div className="space-y-3">
                  <span className="text-xs font-mono text-[#D4AF37] uppercase tracking-widest block">DEPLOYABLE DEPARTMENTS</span>
                  <h3 className="font-serif text-2xl sm:text-4xl font-extralight text-white leading-tight">Comprehensive Marketing Coverage</h3>
                </div>
                <p className="text-gray-400 text-sm max-w-2xl leading-relaxed">
                  We deploy across organic search optimization, paid media budgets, cinematic asset development, and advanced conversion tracking. Explore all 20 of our core marketing capabilities.
                </p>
                <button
                  onClick={() => setActiveTab('services')}
                  className="px-6 py-3 rounded-none border border-white/15 text-white hover:border-[#D4AF37] hover:bg-white/5 font-sans text-xs tracking-widest uppercase font-bold transition-all cursor-pointer"
                >
                  View All 20 Services
                </button>
              </div>
            </section>

            {/* Testimonials Slider Widget */}
            <section className="bg-[#0B0B0B] py-24 px-4 relative overflow-hidden">
              <div className="max-w-5xl mx-auto space-y-12">
                
                <div className="text-center">
                  <span className="text-xs font-mono text-[#D4AF37] uppercase tracking-widest block">PARTNER REVIEWS</span>
                  <h3 className="font-serif text-2xl sm:text-4xl font-extralight text-white mt-2">What Executive Directors Say</h3>
                </div>

                {/* Slider layout */}
                <div className="bg-[#121212]/30 border border-white/5 rounded-none p-6 sm:p-10 relative shadow-2xl flex flex-col md:flex-row items-center md:items-start gap-6">
                  
                  {/* Photo */}
                  <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-none overflow-hidden border border-white/10 bg-neutral-900 flex-shrink-0">
                    <img 
                      src={testimonials[testimonialIdx]?.image} 
                      alt={testimonials[testimonialIdx]?.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Quote and Author */}
                  <div className="space-y-4 text-center md:text-left flex-grow">
                    <p className="text-gray-300 font-sans text-sm sm:text-base italic leading-relaxed">
                      "{testimonials[testimonialIdx]?.review}"
                    </p>
                    <div>
                      <h4 className="font-serif font-light text-lg text-white">
                        {testimonials[testimonialIdx]?.name}
                      </h4>
                      <span className="text-xs font-mono text-[#D4AF37]">
                        {testimonials[testimonialIdx]?.role}, {testimonials[testimonialIdx]?.company}
                      </span>
                    </div>
                  </div>

                  {/* Navigation absolute toggles */}
                  <div className="flex md:flex-col gap-2 flex-row justify-center mt-4 md:mt-0">
                    <button
                      onClick={handleTestimonialPrev}
                      className="p-2.5 border border-white/10 rounded-none bg-black cursor-pointer text-gray-400 hover:text-white hover:border-[#D4AF37]"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleTestimonialNext}
                      className="p-2.5 border border-white/10 rounded-none bg-black cursor-pointer text-gray-400 hover:text-white hover:border-[#D4AF37]"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                </div>

              </div>
            </section>

          </div>
        )}

        {/* Sectional Views triggered via Navbar activeTab selection */}
        {activeTab === 'about' && <About />}
        {activeTab === 'services' && <Services setActiveTab={setActiveTab} />}
        {activeTab === 'portfolio' && <Portfolio />}
        {activeTab === 'pricing' && <Pricing setActiveTab={setActiveTab} />}
        {activeTab === 'blog' && <Blog />}
        {activeTab === 'faq' && <FAQ />}
        {activeTab === 'contact' && <Contact />}
        {activeTab === 'converter' && <CurrencyConverter />}
        {activeTab === 'get-started' && <LeadGenerator />}
        {activeTab === 'admin' && <Admin />}

      </main>

      {/* Corporate Footprint Area */}
      <footer className="bg-black border-t border-white/5 pt-16 pb-12 px-4 text-gray-400 font-sans text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          {/* Logo & Pitch */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded-none border border-[#D4AF37] flex items-center justify-center bg-[#0B0B0B]">
                <span className="font-serif font-bold text-xs text-[#D4AF37]">B</span>
              </div>
              <span className="font-serif font-light tracking-[0.2em] text-white text-base">BLACKSTONE</span>
            </div>
            <p className="text-gray-500 leading-relaxed max-w-sm">
              An elite corporate digital growth firm delivering analytical social media, high-ROAS creative performance, and authority-building search engine dominance.
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-2 space-y-3">
            <span className="font-mono text-[9px] text-[#D4AF37] tracking-[0.25em] uppercase block font-bold">DIRECTORY</span>
            <ul className="space-y-2 font-medium">
              <li><button onClick={() => setActiveTab('home')} className="hover:text-[#D4AF37] cursor-pointer">Home</button></li>
              <li><button onClick={() => setActiveTab('about')} className="hover:text-[#D4AF37] cursor-pointer">About Us</button></li>
              <li><button onClick={() => setActiveTab('services')} className="hover:text-[#D4AF37] cursor-pointer">Our Services</button></li>
              <li><button onClick={() => setActiveTab('portfolio')} className="hover:text-[#D4AF37] cursor-pointer">Case Studies</button></li>
              <li><button onClick={() => setActiveTab('converter')} className="hover:text-[#D4AF37] cursor-pointer">FX Converter</button></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <span className="font-mono text-[9px] text-[#D4AF37] tracking-[0.25em] uppercase block font-bold">CMS CONTROLS</span>
            <ul className="space-y-2 font-medium">
              <li><button onClick={() => setActiveTab('pricing')} className="hover:text-[#D4AF37] cursor-pointer">Pricing Retainers</button></li>
              <li><button onClick={() => setActiveTab('blog')} className="hover:text-[#D4AF37] cursor-pointer">Insights Blog</button></li>
              <li><button onClick={() => setActiveTab('admin')} className="hover:text-[#D4AF37] cursor-pointer">Admin Panel</button></li>
              <li><button onClick={() => setActiveTab('faq')} className="hover:text-[#D4AF37] cursor-pointer">FAQ Directory</button></li>
            </ul>
          </div>

          {/* Newsletter subscription form */}
          <div className="md:col-span-4 space-y-3">
            <span className="font-mono text-[9px] text-[#D4AF37] tracking-[0.25em] uppercase block font-bold">SUBSCRIBE TO INSIGHTS</span>
            <p className="text-gray-500 max-w-sm leading-relaxed mb-3">
              Receive Alexander Sterling's weekly editorial on search engine algorithm updates and paid social matrices.
            </p>
            {newsletterSuccess ? (
              <span className="text-xs font-mono text-[#D4AF37] block bg-[#D4AF37]/10 border border-[#D4AF37]/20 p-2.5 rounded-none text-center">
                ✓ Newsletter Subscription Confirmed
              </span>
            ) : (
              <form onSubmit={submitNewsletter} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="executive@company.com"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-[#0B0B0B] border border-white/10 rounded-none px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37] flex-grow"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#D4AF37] hover:bg-white text-[#0B0B0B] hover:text-black font-sans font-bold text-xs tracking-wider uppercase rounded-none transition-colors"
                >
                  Join
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Footnotes block */}
        <div className="max-w-7xl mx-auto border-t border-white/5 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-gray-500 font-medium text-xs">
          
          <div className="flex flex-wrap gap-4">
            <span>© 2026 Blackstone Marketing Agency. All Rights Secured.</span>
            <span>•</span>
            <button className="hover:text-white cursor-pointer">Privacy Protocol</button>
            <span>•</span>
            <button className="hover:text-white cursor-pointer">Terms of Leverage</button>
          </div>

          {/* Social icons */}
          <div className="flex items-center space-x-4">
            <a href="#" className="hover:text-[#D4AF37]"><Facebook className="w-4 h-4" /></a>
            <a href="#" className="hover:text-[#D4AF37]"><Instagram className="w-4 h-4" /></a>
            <a href="#" className="hover:text-[#D4AF37]"><Linkedin className="w-4 h-4" /></a>
            <a href="#" className="hover:text-[#D4AF37]"><Youtube className="w-4 h-4" /></a>
          </div>

        </div>
      </footer>

      {/* FLOATING ACTION OVERLAYS */}
      
      {/* Floating WhatsApp Bubble */}
      <a
        href="https://wa.me/12125550192?text=Hello%20Blackstone%2C%20I%20would%20like%20to%20request%20a%20strategy%20consultation."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-20 z-40 w-12 h-12 rounded-none bg-emerald-700 text-white flex items-center justify-center hover:scale-105 transition-all shadow-[0_4px_15px_rgba(4,120,87,0.3)] cursor-pointer"
        title="Direct WhatsApp Dispatch"
      >
        <Phone className="w-5 h-5 fill-current" />
      </a>

      {/* Floating Chat Bubble Widget */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="w-12 h-12 rounded-none bg-[#D4AF37] text-black flex items-center justify-center hover:scale-105 transition-all shadow-[0_4px_15px_rgba(212,175,55,0.3)] cursor-pointer focus:outline-none"
          title="Direct Automated Desk"
        >
          {chatOpen ? <X className="w-5 h-5 stroke-[2.5]" /> : <MessageSquare className="w-5 h-5 fill-current" />}
        </button>

        {chatOpen && (
          <div className="absolute bottom-16 right-0 w-80 max-h-96 bg-[#121212] border border-white/10 rounded-none shadow-2xl flex flex-col justify-between overflow-hidden" id="chat-widget">
            
            {/* Header */}
            <div className="bg-black/80 px-4 py-3 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-none animate-pulse" />
                <span className="font-mono text-[10px] text-white tracking-widest uppercase font-semibold">Blackstone Assist</span>
              </div>
              <button onClick={() => setChatOpen(false)} className="text-gray-500 hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="p-4 space-y-3 overflow-y-auto h-60 text-xs font-sans flex flex-col">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`p-2.5 rounded-none max-w-[85%] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#D4AF37] text-black self-end font-semibold'
                      : 'bg-[#1E1E1E] text-gray-300 self-start border border-white/5'
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            {/* Input field */}
            <form onSubmit={handleSendChat} className="p-2 border-t border-white/5 bg-[#0B0B0B] flex gap-1.5">
              <input
                type="text"
                placeholder="Ask assist..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="bg-[#121212] border border-white/10 text-xs font-sans rounded-none px-3 py-2 focus:outline-none focus:border-[#D4AF37] flex-grow text-white"
              />
              <button
                type="submit"
                className="p-2 rounded-none bg-[#D4AF37] text-black hover:bg-white transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 fill-current" />
              </button>
            </form>

          </div>
        )}
      </div>

    </div>
  );
}
