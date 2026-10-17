import React, { useState, useEffect, useRef } from 'react';
import { Target, Menu, X, ChevronDown, Sliders } from 'lucide-react';
import { PRODUCTS } from '../data/products';

const Navbar = ({ onOpenQuote, onNavigateHome, onNavigateCatalog, onNavigateProduct, onNavigateConfigurator, currentView }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [configDropdownOpen, setConfigDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setConfigDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLinkClick = (action) => {
    setMobileMenuOpen(false);
    setConfigDropdownOpen(false);
    if (action) action();
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      scrolled 
        ? 'bg-neutral-950/90 backdrop-blur-xl border-b border-white/10 py-3 shadow-2xl' 
        : 'bg-gradient-to-b from-neutral-950/90 to-transparent py-5'
    }`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button 
          onClick={() => handleLinkClick(onNavigateHome)} 
          className="flex items-center gap-3 group text-left cursor-pointer"
        >
          <div className="w-11 h-11 rounded-xl bg-white p-1 flex items-center justify-center shadow-lg shadow-black/40 group-hover:scale-105 transition-transform overflow-hidden shrink-0 border border-white/20">
            <img 
              src="/krnet%20logo.jpeg" 
              alt="KR Net Makers Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tight text-white font-heading leading-none flex items-center gap-1">
              KR NET <span className="text-red-500">MAKERS</span>
            </span>
            <span className="text-[9px] text-neutral-400 font-mono tracking-widest uppercase">
              Khalil-Ur-Rehman Sports • Sialkot
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-7 text-xs font-semibold uppercase tracking-wider text-neutral-300">
          <button 
            onClick={() => handleLinkClick(onNavigateHome)}
            className={`transition-colors cursor-pointer ${currentView === 'home' ? 'text-red-500 font-bold' : 'hover:text-red-500'}`}
          >
            Home
          </button>

          <button 
            onClick={() => handleLinkClick(onNavigateCatalog)}
            className="hover:text-red-500 transition-colors cursor-pointer"
          >
            Product Catalog
          </button>

          <button 
            onClick={() => handleLinkClick(onNavigateConfigurator)}
            className="hover:text-red-500 transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <Sliders className="w-3.5 h-3.5 text-red-500" />
            <span>Net Configurator</span>
          </button>

          {/* Sport Configurators Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setConfigDropdownOpen(!configDropdownOpen)}
              className="flex items-center gap-1.5 py-1 text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              <span>Product Specs</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${configDropdownOpen ? 'rotate-180 text-red-500' : ''}`} />
            </button>

            {configDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-72 rounded-2xl glass-panel p-2 border-white/15 shadow-2xl bg-neutral-950/95 backdrop-blur-2xl animate-in fade-in zoom-in-95 duration-150">
                <div className="px-3 py-2 text-[10px] font-mono text-neutral-400 uppercase tracking-widest border-b border-white/10">
                  Select Product Specification:
                </div>
                <div className="py-1 space-y-1">
                  {PRODUCTS.map(p => (
                    <button
                      key={p.id}
                      onClick={() => handleLinkClick(() => onNavigateProduct(p.id))}
                      className="w-full text-left p-2.5 rounded-xl hover:bg-red-600/15 hover:border-red-500/30 border border-transparent transition-all flex items-center justify-between group cursor-pointer"
                    >
                      <div>
                        <div className="text-xs font-bold text-white group-hover:text-red-400 transition-colors">
                          {p.category} Netting
                        </div>
                        <div className="text-[10px] text-neutral-400 font-mono truncate max-w-[190px]">
                          {p.name}
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                        Go →
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a 
            href="#export" 
            onClick={(e) => {
              if (currentView !== 'home') {
                e.preventDefault();
                onNavigateHome();
                setTimeout(() => {
                  const el = document.getElementById('export');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }
            }}
            className="hover:text-red-500 transition-colors font-mono text-red-400"
          >
            Sialkot Export
          </a>
        </div>

        {/* Desktop Right Action */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onOpenQuote}
            className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-red-950/50 transition-all hover:scale-105"
          >
            <Target className="w-4 h-4" />
            <span>Get Custom Quote</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-white"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-b border-white/10 p-6 space-y-4 animate-in slide-in-from-top-5 duration-200 bg-neutral-950/95">
          <button
            onClick={() => handleLinkClick(onNavigateHome)}
            className="block w-full text-left text-sm font-bold text-white hover:text-red-500"
          >
            Home
          </button>
          
          <button
            onClick={() => handleLinkClick(onNavigateCatalog)}
            className="block w-full text-left text-sm font-bold text-white hover:text-red-500 cursor-pointer"
          >
            Product Catalog
          </button>

          <button
            onClick={() => handleLinkClick(onNavigateConfigurator)}
            className="block w-full text-left text-sm font-bold text-red-400 hover:text-red-300 cursor-pointer flex items-center gap-2"
          >
            <Sliders className="w-4 h-4 text-red-500" />
            <span>Net Specification Configurator</span>
          </button>

          {/* Mobile Configurators List */}
          <div className="pt-2 border-t border-white/10 space-y-2">
            <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">
              Sport Configurators:
            </span>
            <div className="grid grid-cols-2 gap-2">
              {PRODUCTS.map(p => (
                <button
                  key={p.id}
                  onClick={() => handleLinkClick(() => onNavigateProduct(p.id))}
                  className="p-2.5 rounded-xl bg-white/5 text-left border border-white/10 hover:border-red-500 text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <span>
                    {p.category === 'Football' ? '⚽' : p.category === 'Cricket' ? '🏏' : p.category === 'Hockey' ? '🏑' : p.category === 'Padel' ? '🎾' : p.category === 'Golf' ? '⛳' : p.category === 'Safety' ? '🦺' : p.category === 'Volleyball' ? '🏐' : '🛡️'}
                  </span>
                  <span>{p.category}</span>
                </button>
              ))}
            </div>
          </div>

          <a
            href="#export"
            onClick={(e) => {
              setMobileMenuOpen(false);
              if (currentView !== 'home') {
                e.preventDefault();
                onNavigateHome();
                setTimeout(() => {
                  const el = document.getElementById('export');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }
            }}
            className="block text-sm font-bold text-red-400 pt-2"
          >
            Global Export & Heritage
          </a>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenQuote();
            }}
            className="w-full py-3 rounded-xl bg-red-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
          >
            <Target className="w-4 h-4" />
            <span>Get Custom Quote</span>
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
