import React, { useState } from 'react';
import { EXPORT_DESTINATIONS, COMPLIANCE_BADGES } from '../data/products';
import { Globe, Plane, ShieldCheck, Award, CheckCircle2, Flame, MapPin, ArrowRight } from 'lucide-react';

const iconMap = {
  ShieldCheck: ShieldCheck,
  Award: Award,
  CheckCircle2: CheckCircle2,
  Flame: Flame
};

const ExportShowcase = () => {
  const [activeDestination, setActiveDestination] = useState(EXPORT_DESTINATIONS[0]);

  return (
    <section id="export" className="relative w-full py-24 bg-white border-y border-slate-200 text-neutral-900 overflow-hidden">
      {/* Background technical dot grid */}
      <div 
        className="absolute inset-0 opacity-40 pointer-events-none" 
        style={{ 
          backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', 
          backgroundSize: '24px 24px' 
        }} 
      />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-600 text-xs font-bold uppercase tracking-widest mb-3 shadow-xs">
            <Globe className="w-3.5 h-3.5" />
            <span>Sialkot, Pakistan • Global Shipping Matrix</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-neutral-950 uppercase tracking-tight font-heading">
            Global Export & <span className="text-red-600">Quality Showcase</span>
          </h2>
          <p className="text-neutral-600 text-sm font-light mt-2 max-w-2xl mx-auto">
            Crafted in the legendary sports manufacturing capital of Sialkot, exporting high-tensile nets to over 50 countries worldwide.
          </p>
        </div>

        {/* Global Export Interactive Vector Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          
          {/* Interactive SVG World Map Box (7 Cols) */}
          <div className="lg:col-span-7 bg-slate-50/90 p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-200/60 relative overflow-hidden">
            
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-600 animate-ping" />
                <span className="text-xs font-bold text-neutral-950 uppercase tracking-wider font-mono">
                  Sialkot Export Node Hub
                </span>
              </div>
              <span className="text-[11px] text-neutral-500 font-mono">Air & Sea Cargo Ready</span>
            </div>

            {/* Stylized SVG Map Container */}
            <div className="relative w-full h-[320px] bg-slate-950 rounded-2xl border border-slate-800 p-4 flex items-center justify-center overflow-hidden shadow-inner">
              
              {/* World Grid Texture Lines */}
              <svg className="absolute inset-0 w-full h-full text-white/10" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M 0,20 Q 50,15 100,20 M 0,40 Q 50,35 100,40 M 0,60 Q 50,55 100,60 M 0,80 Q 50,75 100,80" fill="none" stroke="currentColor" strokeWidth="0.3" strokeDasharray="2,2" />
                <path d="M 20,0 Q 15,50 20,100 M 40,0 Q 35,50 40,100 M 60,0 Q 55,50 60,100 M 80,0 Q 75,50 80,100" fill="none" stroke="currentColor" strokeWidth="0.3" strokeDasharray="2,2" />
              </svg>

              {/* Sialkot HQ Origin Glowing Marker */}
              <div className="absolute top-[40%] left-[67%] -translate-x-1/2 -translate-y-1/2 z-30 group cursor-pointer" title="Sialkot Production HQ">
                <div className="relative flex items-center justify-center">
                  <span className="absolute w-8 h-8 rounded-full bg-red-600/40 animate-ping" />
                  <div className="w-5 h-5 rounded-full bg-red-600 border-2 border-white flex items-center justify-center text-white shadow-xl shadow-red-600">
                    <Flame className="w-3 h-3 fill-current" />
                  </div>
                </div>
              </div>

              {/* Destination Pin Markers */}
              {EXPORT_DESTINATIONS.map((dest) => {
                const isSelected = activeDestination.code === dest.code;
                return (
                  <button
                    key={dest.code}
                    onClick={() => setActiveDestination(dest)}
                    style={{ left: `${dest.coordinates.x}%`, top: `${dest.coordinates.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 group transition-all duration-300 ${
                      isSelected ? 'scale-125 z-40' : 'hover:scale-110'
                    }`}
                  >
                    <div className={`p-1.5 rounded-full flex items-center gap-1.5 border backdrop-blur-md transition-all ${
                      isSelected 
                        ? 'bg-red-600 text-white border-red-400 shadow-lg shadow-red-950/60 ring-4 ring-red-500/20' 
                        : 'bg-neutral-900/90 text-neutral-300 border-white/20 hover:border-white'
                    }`}>
                      <span className="text-[10px] font-black font-mono px-1">{dest.code}</span>
                    </div>
                  </button>
                );
              })}

            </div>

            {/* Destination Switcher Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider block mr-2">
                Click Export Region:
              </span>
              {EXPORT_DESTINATIONS.map((dest) => (
                <button
                  key={dest.code}
                  onClick={() => setActiveDestination(dest)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    activeDestination.code === dest.code
                      ? 'bg-red-600 text-white shadow-md shadow-red-950/20 scale-105'
                      : 'bg-white text-neutral-700 border border-slate-200 hover:text-neutral-950 hover:bg-slate-100 hover:border-slate-300'
                  }`}
                >
                  {dest.country.split(' ')[0]} ({dest.code})
                </button>
              ))}
            </div>

          </div>

          {/* Active Destination Detail Card (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-red-200/80 relative overflow-hidden shadow-xl shadow-red-500/5">
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                <div>
                  <span className="text-[10px] font-mono text-red-600 uppercase font-bold tracking-wider">
                    DESTINATION PROFILE
                  </span>
                  <h3 className="text-2xl font-black uppercase font-heading text-neutral-950">
                    {activeDestination.country}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center text-red-600 font-mono font-bold text-sm shadow-xs">
                  {activeDestination.code}
                </div>
              </div>

              <div className="space-y-4 text-xs font-mono">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1">
                  <span className="text-neutral-500 block text-[10px]">ANNUAL SHIPMENT VOLUME</span>
                  <span className="text-2xl font-black text-neutral-950 font-heading">{activeDestination.volume}</span>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1">
                  <span className="text-neutral-500 block text-[10px]">KEY CLIENT SECTOR</span>
                  <span className="text-sm font-bold text-red-600">{activeDestination.clients}</span>
                </div>

                <div className="bg-slate-900 text-white p-4 rounded-xl border border-slate-800 space-y-2 shadow-md">
                  <span className="text-[10px] text-neutral-400 font-sans block uppercase tracking-wider font-semibold">Custom Clearance & Freight Support:</span>
                  <ul className="text-[11px] text-neutral-300 space-y-1 list-disc list-inside font-sans">
                    <li>Full CIF & FOB Port Delivery Terms</li>
                    <li>Certificate of Origin from Sialkot Chamber of Commerce</li>
                    <li>Custom Containerized Packing for High-Density Rolls</li>
                  </ul>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* International Quality Compliance Badges */}
        <div className="pt-8 border-t border-slate-200">
          <div className="text-center mb-8">
            <h3 className="text-xl font-bold uppercase font-heading text-neutral-950">
              International Quality & Compliance Standards
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMPLIANCE_BADGES.map((badge, i) => {
              const IconComp = iconMap[badge.icon] || ShieldCheck;
              return (
                <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-red-500/40 hover:shadow-lg transition-all flex flex-col justify-between shadow-xs">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center text-red-600 mb-4">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm font-bold text-neutral-900 font-heading mb-2">{badge.title}</h4>
                    <p className="text-xs text-neutral-600 font-light leading-relaxed">{badge.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] text-emerald-600 font-mono font-bold">
                    <span>VERIFIED</span>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ExportShowcase;
