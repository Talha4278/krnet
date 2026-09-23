import React, { useState } from 'react';
import NetPhysicsCanvas from './NetPhysicsCanvas';
import { Target, Shield, ArrowRight, Sparkles, Award, Play } from 'lucide-react';

const HeroSection = ({ onOpenQuote, onExploreCatalog }) => {
  const [selectedBall, setSelectedBall] = useState('football');
  const [triggerImpactSignal, setTriggerImpactSignal] = useState(0);

  const handleFireImpact = () => {
    setTriggerImpactSignal(prev => prev + 1);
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
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3 mb-10 glass-panel p-2 rounded-2xl border-white/10 backdrop-blur-xl">
          <span className="text-xs text-neutral-400 font-mono px-3 uppercase tracking-wider font-semibold">
            Select 3D Projectile:
          </span>

          <button
            onClick={() => { setSelectedBall('football'); handleFireImpact(); }}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              selectedBall === 'football' 
                ? 'bg-red-600 text-white shadow-md shadow-red-900/50 scale-105' 
                : 'bg-white/5 text-neutral-300 hover:bg-white/10'
            }`}
          >
            ⚽ Football Goal (5mm)
          </button>

          <button
            onClick={() => { setSelectedBall('cricket'); handleFireImpact(); }}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              selectedBall === 'cricket' 
                ? 'bg-red-600 text-white shadow-md shadow-red-900/50 scale-105' 
                : 'bg-white/5 text-neutral-300 hover:bg-white/10'
            }`}
          >
            🏏 Cricket Tunnel (3mm)
          </button>

          <button
            onClick={() => { setSelectedBall('hockey'); handleFireImpact(); }}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              selectedBall === 'hockey' 
                ? 'bg-red-600 text-white shadow-md shadow-red-900/50 scale-105' 
                : 'bg-white/5 text-neutral-300 hover:bg-white/10'
            }`}
          >
            🏑 Field Hockey Net
          </button>

          <button
            onClick={handleFireImpact}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-500 to-red-500 text-neutral-950 flex items-center gap-1.5 hover:brightness-110 active:scale-95 transition-all shadow-lg"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> Fire Impact 🚀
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
