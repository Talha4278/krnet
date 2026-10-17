import React, { useState } from 'react';
import NetPhysicsCanvas from './NetPhysicsCanvas';
import { Target, Shield, ArrowRight, Sparkles, Award } from 'lucide-react';

const BALL_TO_PRODUCT_MAP = {
  football: { id: 'football-pro-5mm', name: 'FIFA Stadium Football Net' },
  cricket: { id: 'cricket-cage-hdpe', name: 'Cricket Batting Tunnel' },
  hockey: { id: 'hockey-impact-pro', name: 'Field Hockey Goal Net' },
  padel: { id: 'padel-court-pro-net', name: 'Pro-Tour Padel Netting' },
  golf: { id: 'golf-baffle-impact-cage', name: 'Golf Impact Baffle Net' },
  safety: { id: 'safety-industrial-fall-arrest', name: 'Industrial Safety Net' }
};

const HeroSection = ({ onOpenQuote, onExploreCatalog, onNavigateProduct }) => {
  const [selectedBall, setSelectedBall] = useState('football');
  const [triggerImpactSignal, setTriggerImpactSignal] = useState(0);

  const handleSelectBall = (ball) => {
    setSelectedBall(ball);
    setTriggerImpactSignal(prev => prev + 1);
  };

  const handleNavigateToDetails = (ball) => {
    if (onNavigateProduct && BALL_TO_PRODUCT_MAP[ball]) {
      onNavigateProduct(BALL_TO_PRODUCT_MAP[ball].id);
    }
  };

  return (
    <section className="relative w-full min-h-screen bg-neutral-950 flex flex-col justify-between overflow-hidden pt-20 border-b border-white/10">
      {/* Background Interactive Mesh Canvas */}
      <div className="absolute inset-0 z-0">
        <NetPhysicsCanvas ballType={selectedBall} triggerImpactSignal={triggerImpactSignal} />
      </div>

      {/* Radial Gradient Dimmer Overlay for Readability */}
      <div className="absolute inset-0 bg-radial from-transparent via-neutral-950/60 to-neutral-950/90 pointer-events-none z-10" />

      {/* Hero Content */}
      <div className="relative z-20 container mx-auto px-6 pt-12 pb-24 flex flex-col items-center text-center my-auto pointer-events-none">
        
        {/* Brand Header Tag */}
        <div className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-red-500/30 text-red-500 text-xs font-bold uppercase tracking-widest mb-6 shadow-lg shadow-red-950/40">
          <Award className="w-4 h-4 text-red-500 animate-pulse" />
          <span>KHALIL-UR-REHMAN SPORTS • SIALKOT, PAKISTAN</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-white max-w-5xl leading-[1.08] mb-6 font-heading drop-shadow-2xl">
          Engineered for <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-600 text-glow-red">Impact.</span><br />
          Crafted for <span className="underline decoration-red-600 decoration-4 underline-offset-8">Champions.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-base md:text-xl text-neutral-300 max-w-2xl font-light mb-10 leading-relaxed">
          High-performance sports netting manufactured with UV-stabilized HDPE & Nylon. Built to withstand maximum projectile velocity for stadiums, academies & global arenas.
        </p>

        {/* Interactive Ball Impact Controller Buttons */}
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2.5 mb-4 glass-panel p-2.5 rounded-2xl border-white/10 backdrop-blur-xl max-w-4xl mx-auto shadow-2xl">
          <span className="text-xs text-neutral-400 font-mono px-2 uppercase tracking-wider font-semibold hidden sm:inline">
            Select 3D Projectile:
          </span>

          <button
            onClick={() => handleNavigateToDetails('football')}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
              selectedBall === 'football' 
                ? 'bg-red-600 text-white shadow-md shadow-red-900/50 scale-105 ring-2 ring-red-400/40' 
                : 'bg-white/5 text-neutral-300 hover:bg-white/10'
            }`}
          >
            <span>⚽ Football (5mm)</span>
          </button>

          <button
            onClick={() => handleNavigateToDetails('cricket')}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
              selectedBall === 'cricket' 
                ? 'bg-red-600 text-white shadow-md shadow-red-900/50 scale-105 ring-2 ring-red-400/40' 
                : 'bg-white/5 text-neutral-300 hover:bg-white/10'
            }`}
          >
            <span>🏏 Cricket (3mm)</span>
          </button>

          <button
            onClick={() => handleNavigateToDetails('hockey')}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
              selectedBall === 'hockey' 
                ? 'bg-red-600 text-white shadow-md shadow-red-900/50 scale-105 ring-2 ring-red-400/40' 
                : 'bg-white/5 text-neutral-300 hover:bg-white/10'
            }`}
          >
            <span>🏑 Hockey (4.5mm)</span>
          </button>

          <button
            onClick={() => handleNavigateToDetails('padel')}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
              selectedBall === 'padel' 
                ? 'bg-red-600 text-white shadow-md shadow-red-900/50 scale-105 ring-2 ring-red-400/40' 
                : 'bg-white/5 text-neutral-300 hover:bg-white/10'
            }`}
          >
            <span>🎾 Padel (3.5mm)</span>
          </button>

          <button
            onClick={() => handleNavigateToDetails('golf')}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
              selectedBall === 'golf' 
                ? 'bg-red-600 text-white shadow-md shadow-red-900/50 scale-105 ring-2 ring-red-400/40' 
                : 'bg-white/5 text-neutral-300 hover:bg-white/10'
            }`}
          >
            <span>⛳ Golf (20mm)</span>
          </button>

          <button
            onClick={() => handleNavigateToDetails('safety')}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
              selectedBall === 'safety' 
                ? 'bg-red-600 text-white shadow-md shadow-red-900/50 scale-105 ring-2 ring-red-400/40' 
                : 'bg-white/5 text-neutral-300 hover:bg-white/10'
            }`}
          >
            <span>🦺 Safety (6mm)</span>
          </button>
        </div>

        {/* Quick Action Navigation Strip for Selected Sport */}
        <div className="pointer-events-auto mb-10 flex items-center justify-center">
          <button
            onClick={() => handleNavigateToDetails(selectedBall)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-red-600/90 hover:bg-red-600 text-white text-xs font-bold uppercase tracking-wider backdrop-blur-md transition-all hover:scale-105 shadow-xl shadow-red-950/50 group cursor-pointer border border-red-500/40"
          >
            <span>Inspect {BALL_TO_PRODUCT_MAP[selectedBall]?.name} Blueprint Specs & 3D Frame</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* CTA Buttons */}
        <div className="pointer-events-auto flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={onExploreCatalog}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-3 transition-all duration-200 hover:scale-105 shadow-xl shadow-red-950/60"
          >
            <span>Explore Product Catalog</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => onOpenQuote()}
            className="w-full sm:w-auto px-8 py-4 rounded-xl glass-panel hover:bg-white/10 text-white font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-3 transition-all border border-white/20 hover:border-red-500/50"
          >
            <Target className="w-5 h-5 text-red-500" />
            <span>Get Custom Net Quote</span>
          </button>
        </div>
      </div>

      {/* Bottom Metrics Counter Bar */}
      <div className="relative z-20 w-full border-t border-white/10 bg-neutral-950/80 backdrop-blur-lg py-6">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col">
            <span className="text-2xl md:text-3xl font-extrabold text-white font-heading">40+ YEARS</span>
            <span className="text-xs text-neutral-400 uppercase tracking-widest">Sialkot Craftsmanship</span>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl md:text-3xl font-extrabold text-red-500 font-heading">50+ COUNTRIES</span>
            <span className="text-xs text-neutral-400 uppercase tracking-widest">Global Export Reach</span>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl md:text-3xl font-extrabold text-white font-heading">2mm to 6mm</span>
            <span className="text-xs text-neutral-400 uppercase tracking-widest">Cord Gauge Options</span>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl md:text-3xl font-extrabold text-emerald-400 font-heading">ISO 9001:2015</span>
            <span className="text-xs text-neutral-400 uppercase tracking-widest">Certified Production</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
