import React, { useState } from 'react';
import { Menu, X, Shield, Lock } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'converter', label: 'FX Converter' },
    { id: 'blog', label: 'Insights' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0B0B0B]/85 backdrop-blur-md border-b border-[#D4AF37]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div 
            onClick={() => setActiveTab('home')} 
            className="flex items-center space-x-4 cursor-pointer group"
            id="nav-logo"
          >
            <div className="w-8 h-8 bg-[#D4AF37] rotate-45 flex items-center justify-center text-black transition-transform duration-500 group-hover:rotate-[135deg]">
              <span className="-rotate-45 block font-serif font-black text-sm">B</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold tracking-[0.2em] text-white text-lg group-hover:text-[#D4AF37] transition-colors duration-300 leading-none">
                BLACKSTONE
              </span>
              <span className="text-[8px] font-mono tracking-[0.3em] text-[#D4AF37] mt-1">MARKETING AGENCY</span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false);
                }}
                className={`text-[11px] uppercase tracking-widest font-semibold transition-colors duration-300 cursor-pointer ${
                  activeTab === item.id 
                    ? 'text-[#D4AF37]' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              id="nav-admin-btn"
              onClick={() => setActiveTab('admin')}
              className="p-2 text-gray-500 hover:text-[#D4AF37] hover:bg-white/5 rounded-none transition-all duration-300 flex items-center space-x-1"
              title="Admin CMS Portal"
            >
              <Lock className="w-4 h-4" />
              <span className="text-xs font-mono font-medium">CMS</span>
            </button>
            
            <button
              id="nav-cta-btn"
              onClick={() => setActiveTab('get-started')}
              className="px-6 py-2 border border-[#D4AF37] bg-transparent text-[#D4AF37] text-[10px] uppercase font-bold tracking-widest hover:bg-[#D4AF37] hover:text-black transition-all duration-300 rounded-none cursor-pointer"
            >
              Get Consultation
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              onClick={() => setActiveTab('admin')}
              className="p-2 text-gray-400 hover:text-[#D4AF37] rounded"
            >
              <Lock className="w-4 h-4" />
            </button>
            <button
              id="nav-mobile-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded text-gray-400 hover:text-[#D4AF37] focus:outline-none cursor-pointer"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[#0B0B0B] border-b border-[#D4AF37]/15">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 rounded text-base font-sans tracking-wide transition-colors duration-200 ${
                  activeTab === item.id 
                    ? 'bg-[#1E1E1E] text-[#D4AF37] font-semibold' 
                    : 'text-gray-300 hover:bg-[#1E1E1E]/50 hover:text-[#D4AF37]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 pb-2 px-4 border-t border-white/5">
              <button
                onClick={() => {
                  setActiveTab('get-started');
                  setIsOpen(false);
                }}
                className="w-full text-center px-4 py-3 rounded-none bg-[#D4AF37] text-black font-sans font-bold text-xs tracking-widest uppercase hover:bg-white transition-all duration-300"
              >
                Get Consultation
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
