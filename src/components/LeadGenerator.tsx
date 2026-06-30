import React, { useState } from 'react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Sparkles, ArrowRight, Check, Sparkle, Calendar, Clock, BarChart, FileText, Compass, PhoneCall } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function LeadGenerator() {
  // Strategy Generation State
  const [strategyInput, setStrategyInput] = useState({
    businessName: '',
    industry: '',
    currentChallenges: '',
    goals: '',
    channels: 'SEO & Google Ads'
  });
  const [generating, setGenerating] = useState(false);
  const [strategyOutput, setStrategyOutput] = useState<string | null>(null);
  const [isFallback, setIsFallback] = useState(false);

  // Booking Flow State
  const [bookingStep, setBookingStep] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    service: 'Strategy Call & Custom Proposal',
    notes: ''
  });
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleStrategyChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setStrategyInput(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleBookingChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setBookingForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const generateStrategyProposal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!strategyInput.businessName || !strategyInput.industry || !strategyInput.currentChallenges || !strategyInput.goals) {
      setError('Please fill in all core business audit fields.');
      return;
    }

    setGenerating(true);
    setError('');
    setStrategyOutput(null);

    try {
      const response = await fetch('/api/generate-strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(strategyInput)
      });

      if (!response.ok) {
        throw new Error('Failed to query Blackstone AI server.');
      }

      const data = await response.json();
      setStrategyOutput(data.strategy);
      setIsFallback(data.isFallback);
      
      // Auto populate name/company in booking form
      setBookingForm(prev => ({
        ...prev,
        notes: `AI Generated Proposal reviewed for ${strategyInput.businessName}. Core Goal: ${strategyInput.goals}.`
      }));

    } catch (err: any) {
      console.error(err);
      setError('Strategic generator returned an error. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  const submitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingForm.name || !bookingForm.email || !bookingForm.date || !bookingForm.time) {
      setError('Please fill in your name, email, date, and preferred slot.');
      return;
    }

    setBookingLoading(true);
    setError('');

    try {
      // Save booking in Firestore
      await addDoc(collection(db, 'bookings'), {
        ...bookingForm,
        businessName: strategyInput.businessName || '',
        status: 'pending',
        createdAt: serverTimestamp()
      });

      // Save a corresponding CRM lead record as well
      await addDoc(collection(db, 'leads'), {
        name: bookingForm.name,
        email: bookingForm.email,
        phone: bookingForm.phone,
        company: strategyInput.businessName || '',
        service: bookingForm.service,
        budget: 'TBD',
        notes: `Date: ${bookingForm.date} Time: ${bookingForm.time}. Notes: ${bookingForm.notes}`,
        status: 'new',
        createdAt: serverTimestamp()
      });

      setBookingSuccess(true);
      
      // Trigger confetti fireworks celebration
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#ffffff', '#000000']
      });

    } catch (err: any) {
      console.error("Booking error:", err);
      setError('Failed to book. Please check your network and try again.');
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <div className="bg-[#0B0B0B] py-24 px-4 relative overflow-hidden">
      
      {/* Lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        
        {bookingSuccess ? (
          /* BOOKING SUCCESS SCREEN */
          <div className="bg-[#121212]/70 border-2 border-[#D4AF37] rounded-none p-8 sm:p-12 text-center space-y-6 shadow-[0_15px_60px_rgba(212,175,55,0.15)]" id="booking-success">
            <div className="w-20 h-20 rounded-none bg-[#D4AF37]/10 border border-[#D4AF37] flex items-center justify-center mx-auto text-[#D4AF37] animate-pulse">
              <Calendar className="w-10 h-10" />
            </div>
            
            <div className="space-y-2">
              <span className="text-[9px] font-mono tracking-[0.3em] text-[#D4AF37] uppercase font-bold">STRATEGY SESSION SECURED</span>
              <h2 className="font-serif font-extralight text-2xl sm:text-4xl text-white">
                Booking Confirmed!
              </h2>
            </div>

            <p className="text-gray-400 font-sans text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
              We have locked in your strategy audit call. A Blackstone representative will dispatch your calendar event link to <strong>{bookingForm.email}</strong> alongside your customized, fully compiled strategic spreadsheet.
            </p>

            <div className="bg-black/60 p-4 rounded-none border border-white/5 max-w-sm mx-auto text-left font-mono text-[10px] text-gray-300 space-y-1.5">
              <div><span className="text-gray-500">CLIENT PARTNER:</span> {bookingForm.name}</div>
              {strategyInput.businessName && <div><span className="text-gray-500">COMPANY:</span> {strategyInput.businessName}</div>}
              <div><span className="text-gray-500">APPOINTMENT:</span> {bookingForm.date} at {bookingForm.time} EST</div>
              <div><span className="text-gray-500">STRATEGY CORE:</span> {bookingForm.service}</div>
            </div>

            <button
              onClick={() => {
                setBookingSuccess(false);
                setStrategyOutput(null);
                setBookingStep(false);
              }}
              className="px-6 py-3 rounded-none bg-[#D4AF37] text-black font-sans text-xs tracking-widest uppercase font-bold hover:bg-white transition-all duration-300 cursor-pointer"
            >
              Start New Audit
            </button>
          </div>
        ) : bookingStep ? (
          /* APPOINTMENT BOOKING SLOT SELECTOR */
          <div className="bg-[#121212]/30 border border-white/5 rounded-none p-6 sm:p-8 space-y-8 shadow-[0_4px_35px_rgba(0,0,0,0.55)]">
            
            <div className="flex items-center justify-between border-b border-white/5 pb-5">
              <div>
                <h3 className="font-serif font-light text-xl sm:text-2xl text-white">
                  Secure Strategy Slot
                </h3>
                <p className="text-gray-400 font-sans text-xs sm:text-sm">
                  Lock in a 30-minute face-to-face brief with Alexander Sterling.
                </p>
              </div>
              <button
                onClick={() => setBookingStep(false)}
                className="text-[10px] font-mono text-gray-500 hover:text-white cursor-pointer uppercase tracking-widest"
              >
                ← Back
              </button>
            </div>

            {error && (
              <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-none text-xs font-sans text-red-400">
                {error}
              </div>
            )}

            <form onSubmit={submitBooking} className="space-y-6" id="booking-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono tracking-widest uppercase text-gray-500 font-bold block">
                    YOUR NAME *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={bookingForm.name}
                    onChange={handleBookingChange}
                    placeholder="Sterling Draper"
                    className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-sm font-sans text-white focus:outline-none focus:border-[#D4AF37]"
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
                    value={bookingForm.email}
                    onChange={handleBookingChange}
                    placeholder="draper@auraestates.com"
                    className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-sm font-sans text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono tracking-widest uppercase text-gray-500 block">
                    CONTACT PHONE
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={bookingForm.phone}
                    onChange={handleBookingChange}
                    placeholder="+1 (212) 555-0150"
                    className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-sm font-sans text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                {/* Service Selection */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono tracking-widest uppercase text-gray-500 font-bold block">
                    STRATEGIC CORE
                  </label>
                  <select
                    name="service"
                    value={bookingForm.service}
                    onChange={handleBookingChange}
                    className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-xs sm:text-sm font-sans text-white focus:outline-none focus:border-[#D4AF37] h-[46px]"
                  >
                    <option>Strategy Call & Custom Proposal</option>
                    <option>Search Engine Optimization (SEO)</option>
                    <option>High-ROAS Google & Social Ads</option>
                    <option>Corporate Website Redesign</option>
                    <option>Full Digital Department Delegation</option>
                  </select>
                </div>

                {/* Date */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono tracking-widest uppercase text-gray-500 font-bold block">
                    SELECT DATE *
                  </label>
                  <input
                    type="date"
                    name="date"
                    required
                    value={bookingForm.date}
                    onChange={handleBookingChange}
                    className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-sm font-sans text-white focus:outline-none focus:border-[#D4AF37] text-gray-300"
                  />
                </div>

                {/* Time */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono tracking-widest uppercase text-gray-500 font-bold block">
                    SELECT TIME SLOT *
                  </label>
                  <select
                    name="time"
                    required
                    value={bookingForm.time}
                    onChange={handleBookingChange}
                    className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-xs sm:text-sm font-sans text-white focus:outline-none focus:border-[#D4AF37] h-[46px]"
                  >
                    <option value="">Choose Preferred Slot</option>
                    <option>09:30 AM EST</option>
                    <option>11:00 AM EST</option>
                    <option>01:30 PM EST</option>
                    <option>03:00 PM EST</option>
                    <option>04:30 PM EST</option>
                  </select>
                </div>

              </div>

              {/* Notes */}
              <div className="space-y-1.5">
                <label className="text-[9px] font-mono tracking-widest uppercase text-gray-500 block">
                  ADDITIONAL INSTRUCTIONS / SCOPE NOTE
                </label>
                <textarea
                  name="notes"
                  rows={3}
                  value={bookingForm.notes}
                  onChange={handleBookingChange}
                  className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-sm font-sans text-white focus:outline-none focus:border-[#D4AF37] resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={bookingLoading}
                className="w-full py-4 rounded-none bg-[#D4AF37] text-black font-sans font-bold text-xs tracking-widest uppercase hover:bg-white hover:text-black hover:scale-[1.01] transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.15)] disabled:opacity-50 cursor-pointer flex items-center justify-center space-x-2"
              >
                {bookingLoading ? (
                  <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Confirm Consultation</span>
                    <PhoneCall className="w-4 h-4 stroke-[2.5]" />
                  </>
                )}
              </button>
            </form>
          </div>
        ) : strategyOutput ? (
          /* STRATEGY PROPOSAL REVEAL PANEL */
          <div className="space-y-8" id="strategy-reveal-panel">
            
            {/* Action Bar */}
            <div className="bg-[#121212] border border-[#D4AF37]/35 rounded-none p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_10px_45px_rgba(212,175,55,0.08)]">
              <div className="space-y-1 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start space-x-1.5">
                  <Sparkle className="w-4 h-4 text-[#D4AF37] animate-spin" />
                  <span className="text-[9px] font-mono tracking-[0.2em] text-[#D4AF37] uppercase font-bold">AUDIT GENERATION SECURED</span>
                </div>
                <h3 className="font-serif font-light text-lg text-white">
                  Custom Strategy Compiled
                </h3>
                {isFallback && (
                  <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest block">
                    STATIONARY PROPOSAL SYSTEM DETECTED (FALLBACK ACTIVE)
                  </span>
                )}
              </div>
              <button
                onClick={() => setBookingStep(true)}
                className="w-full sm:w-auto px-6 py-3.5 rounded-none bg-[#D4AF37] text-black font-sans font-bold text-xs tracking-widest uppercase hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.15)] flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <span>Book Call & Audit Spreadsheet</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            {/* Strategy Output Doc Sheet */}
            <div className="bg-[#121212]/30 border border-white/5 rounded-none p-6 sm:p-8 shadow-2xl max-h-[60vh] overflow-y-auto">
              <div className="prose prose-invert prose-gold max-w-none text-gray-300 text-xs sm:text-sm font-sans leading-relaxed space-y-6">
                {strategyOutput.split('\n\n').map((para, idx) => {
                  if (para.trim().startsWith('###')) {
                    return (
                      <h3 key={idx} className="font-serif font-light text-base sm:text-lg text-white border-b border-white/5 pb-2 pt-3">
                        {para.replace('###', '').trim()}
                      </h3>
                    );
                  }
                  if (para.trim().startsWith('####')) {
                    return (
                      <h4 key={idx} className="font-serif font-light text-sm sm:text-base text-[#D4AF37] pt-2">
                        {para.replace('####', '').trim()}
                      </h4>
                    );
                  }
                  if (para.trim().startsWith('-')) {
                    return (
                      <ul key={idx} className="list-disc pl-5 space-y-1.5">
                        {para.split('\n').map((li, lIdx) => (
                          <li key={lIdx} className="text-gray-400">
                            {li.replace('-', '').trim()}
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  return (
                    <p key={idx} className="leading-relaxed text-gray-400">
                      {para.trim()}
                    </p>
                  );
                })}
              </div>
            </div>

            {/* Audit reset triggers */}
            <div className="flex justify-between items-center text-[10px] font-mono tracking-widest">
              <button 
                onClick={() => setStrategyOutput(null)}
                className="text-gray-500 hover:text-white transition-colors cursor-pointer uppercase"
              >
                ← Compile Different Strategy
              </button>
              <button 
                onClick={() => setBookingStep(true)}
                className="text-[#D4AF37] hover:underline cursor-pointer uppercase"
              >
                Lock in Consultation slot →
              </button>
            </div>

          </div>
        ) : (
          /* CORE STRATEGY QUESTIONNAIRE FORM */
          <div className="bg-[#121212]/30 border border-white/5 rounded-none p-6 sm:p-8 space-y-8 shadow-[0_4px_35px_rgba(0,0,0,0.55)]">
            
            <div className="text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center space-x-2 px-4 py-1.5 border border-white/10 bg-black/40 mb-6">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
                <span className="text-[9px] font-mono tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
                  BLACKSTONE SYSTEM INTELLIGENCE
                </span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-extralight text-white tracking-tight mb-2">
                Generate Your Customized Marketing Proposal
              </h3>
              <p className="text-gray-400 font-sans text-xs sm:text-sm">
                Provide core business vectors to query Blackstone AI for a custom audit and tactical recommendations.
              </p>
            </div>

            {error && (
              <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-none text-xs font-sans text-red-400">
                {error}
              </div>
            )}

            <form onSubmit={generateStrategyProposal} className="space-y-6" id="strategy-proposal-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Business Name */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono tracking-widest uppercase text-gray-500 font-bold block">
                    BUSINESS NAME / BRAND ENTITY *
                  </label>
                  <input
                    type="text"
                    name="businessName"
                    required
                    value={strategyInput.businessName}
                    onChange={handleStrategyChange}
                    placeholder="e.g. Aura Estates"
                    className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-sm font-sans text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                </div>

                {/* Industry / Sector */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono tracking-widest uppercase text-gray-500 font-bold block">
                    INDUSTRY SECTOR / NICHE *
                  </label>
                  <input
                    type="text"
                    name="industry"
                    required
                    value={strategyInput.industry}
                    onChange={handleStrategyChange}
                    placeholder="e.g. Luxury Real Estate Broker"
                    className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-sm font-sans text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                </div>

              </div>

              {/* Core Challenges */}
              <div className="space-y-1.5">
                <label className="text-[9px] font-mono tracking-widest uppercase text-gray-500 font-bold block">
                  WHAT ARE YOUR PRIMARY DIGITAL MARKETING CHALLENGES? *
                </label>
                <textarea
                  name="currentChallenges"
                  required
                  rows={3}
                  value={strategyInput.currentChallenges}
                  onChange={handleStrategyChange}
                  placeholder="e.g. High cost per lead on Meta Ads, flat search volume, or website feels generic and bounce rate is high."
                  className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-sm font-sans text-white focus:outline-none focus:border-[#D4AF37] resize-none"
                />
              </div>

              {/* Core Goals */}
              <div className="space-y-1.5">
                <label className="text-[9px] font-mono tracking-widest uppercase text-gray-500 font-bold block">
                  PRIMARY TARGET BUSINESS GOALS *
                </label>
                <textarea
                  name="goals"
                  required
                  rows={3}
                  value={strategyInput.goals}
                  onChange={handleStrategyChange}
                  placeholder="e.g. Book 30 pre-qualified consultation calls per month, increase average conversion rate on landing pages, or scale store to $100k/mo spend at 4x ROAS."
                  className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-sm font-sans text-white focus:outline-none focus:border-[#D4AF37] resize-none"
                />
              </div>

              {/* Core Channels of Interest */}
              <div className="space-y-1.5">
                <label className="text-[9px] font-mono tracking-widest uppercase text-gray-500 font-bold block">
                  PRIMARY PERFORMANCE CHANNELS OF INTEREST
                </label>
                <select
                  name="channels"
                  value={strategyInput.channels}
                  onChange={handleStrategyChange}
                  className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-xs sm:text-sm font-sans text-white focus:outline-none focus:border-[#D4AF37] h-[46px]"
                >
                  <option>SEO (Topical organic Search Engine Optimization)</option>
                  <option>PPC (Google Performance Max & Search Search)</option>
                  <option>Facebook & Instagram Paid Social Creative Funnels</option>
                  <option>Omnichannel Scale (SEO, PPC, Conversion Design)</option>
                </select>
              </div>

              {/* Generate Trigger */}
              <button
                type="submit"
                disabled={generating}
                className="w-full py-4 rounded-none bg-[#D4AF37] text-black font-sans font-bold text-xs tracking-[0.2em] uppercase hover:bg-white hover:text-black hover:scale-[1.01] transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.15)] disabled:opacity-50 cursor-pointer flex items-center justify-center space-x-2"
              >
                {generating ? (
                  <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Compile Strategic Audit Proposal</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </>
                )}
              </button>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}
