import React, { useState } from 'react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Sparkles, Mail, Phone, MapPin, Clock, MessageSquare, Check, ArrowRight } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await addDoc(collection(db, 'contact_requests'), {
        ...formData,
        status: 'unread',
        createdAt: serverTimestamp()
      });
      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', company: '', message: '' });
    } catch (err: any) {
      console.error("Error submitting contact request:", err);
      setError('An error occurred during submission. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#0B0B0B] py-24 px-4 relative overflow-hidden">
      
      {/* Glow Lights */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-[#D4AF37]/2 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#D4AF37]/1.5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 border border-white/10 bg-black/40 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[9px] font-mono tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
              SECURE CONNECT DIRECTORY
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extralight text-white mb-4 tracking-tight">
            Initiate Your <span className="italic font-light text-[#D4AF37]">Growth</span> Blueprint
          </h2>
          <p className="text-gray-400 font-sans text-sm sm:text-base leading-relaxed">
            Reach out to our principal directors to request a formal marketing audit or discuss customized digital department delegation.
          </p>
        </div>

        {/* Form and Contact Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Contact Info Suite */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="bg-[#121212]/30 border border-white/5 rounded-none p-8 space-y-6">
              <h3 className="font-serif font-light text-xl text-white border-b border-white/5 pb-4">
                Office Headquarters
              </h3>
              
              <div className="space-y-5 text-gray-300 font-sans text-xs sm:text-sm">
                
                <div className="flex items-start space-x-4">
                  <div className="w-9 h-9 rounded-none bg-black border border-white/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <div>
                    <span className="text-gray-500 font-mono text-[9px] uppercase block tracking-wider mb-0.5">ADDRESS</span>
                    <p className="leading-relaxed text-gray-400">
                      Sector 15 A, <br />
                      Faridabad, Haryana
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-9 h-9 rounded-none bg-black border border-white/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <div>
                    <span className="text-gray-500 font-mono text-[9px] uppercase block tracking-wider mb-0.5">DIRECT EMAIL</span>
                    <a href="mailto:piyushrana@11gmail.com" className="hover:text-[#D4AF37] transition-colors text-gray-400">
                      piyushrana@11gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-9 h-9 rounded-none bg-black border border-white/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <div>
                    <span className="text-gray-500 font-mono text-[9px] uppercase block tracking-wider mb-0.5">OFFICE LINE</span>
                    <a href="tel:7982829840" className="hover:text-[#D4AF37] transition-colors text-gray-400">
                      7982829840
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-9 h-9 rounded-none bg-black border border-white/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <div>
                    <span className="text-gray-500 font-mono text-[9px] uppercase block tracking-wider mb-0.5">OFFICE HOURS</span>
                    <p className="leading-relaxed text-gray-400">
                      Monday – Friday: 09:00 AM – 06:00 PM EST <br />
                      Saturday: By Prior Board Booking Only
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Simulated Map Widget */}
            <div className="rounded-none border border-white/5 bg-black/40 overflow-hidden relative group aspect-video">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#111_0%,#000_100%)] flex flex-col items-center justify-center text-center p-6 space-y-3">
                <MapPin className="w-8 h-8 text-[#D4AF37] animate-pulse" />
                <span className="font-serif font-light text-lg text-white">Faridabad Headquarters</span>
                <span className="font-mono text-[9px] text-gray-500 tracking-wider">LOOKER GEOLOCATION INTEGRATION</span>
              </div>
              <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-md border border-white/5 px-3 py-1 rounded-none text-[9px] font-mono text-gray-400">
                Lat: 28.408900, Lon: 77.317800
              </div>
            </div>

          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 bg-[#121212]/30 border border-white/5 rounded-none p-6 sm:p-8 shadow-[0_4px_30px_rgba(0,0,0,0.55)]">
            
            {success ? (
              <div className="text-center py-16 space-y-4" id="contact-success">
                <div className="w-16 h-16 rounded-none border border-green-500 flex items-center justify-center mx-auto bg-green-500/10">
                  <Check className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="font-serif font-light text-2xl text-white">
                  Message Dispatched
                </h3>
                <p className="text-gray-400 font-sans text-sm max-w-sm mx-auto leading-relaxed">
                  Your contact record has been added to our CRM. A Blackstone principal strategist will review your query and connect with you via email within 4 business hours.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="px-5 py-2.5 rounded-none bg-transparent border border-white/10 text-xs font-mono tracking-widest uppercase hover:border-[#D4AF37] text-white hover:text-[#D4AF37] transition-all duration-300"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" id="contact-form">
                
                <h3 className="font-serif font-light text-xl text-white mb-4">
                  Send Direct Inquiry
                </h3>

                {error && (
                  <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-none text-xs font-sans text-red-400">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-mono tracking-widest uppercase text-gray-500 font-bold block">
                      FULL NAME *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Sterling Draper"
                      className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-sm font-sans text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-mono tracking-widest uppercase text-gray-500 font-bold block">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. draper@auraestates.com"
                      className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-sm font-sans text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-mono tracking-widest uppercase text-gray-500 block">
                      PHONE NUMBER
                    </label>
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +1 (212) 555-0150"
                      className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-sm font-sans text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                    />
                  </div>

                  {/* Company */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-mono tracking-widest uppercase text-gray-500 block">
                      COMPANY / ENTITY
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g. Aura Estates Ltd"
                      className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-sm font-sans text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                    />
                  </div>

                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono tracking-widest uppercase text-gray-500 font-bold block">
                    PROJECT INQUIRY MESSAGE *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Briefly describe your current business challenges, ad spend budgets, or branding project needs..."
                    className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-sm font-sans text-white focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-none bg-[#D4AF37] text-black font-sans font-bold text-xs tracking-[0.25em] uppercase hover:bg-white hover:text-black hover:scale-[1.01] transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.15)] disabled:opacity-50 cursor-pointer flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Dispatch Strategy Request</span>
                      <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                    </>
                  )}
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
