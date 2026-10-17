import React, { useState } from 'react';
import { materials } from '../data/products';
import { ChevronRight, Layers, Circle, Target, Sparkles, Shield, Cpu } from 'lucide-react';

const sports = [
  { label: 'Football', value: 'Football', icon: '⚽', defaultMesh: 100, defaultTwine: 4 },
  { label: 'Cricket', value: 'Cricket', icon: '🏏', defaultMesh: 45, defaultTwine: 3.5 },
  { label: 'Hockey', value: 'Hockey', icon: '🏑', defaultMesh: 40, defaultTwine: 3.5 },
  { label: 'Padel', value: 'Padel', icon: '🎾', defaultMesh: 45, defaultTwine: 3.5 },
  { label: 'Golf', value: 'Golf', icon: '⛳', defaultMesh: 20, defaultTwine: 2.8 },
  { label: 'Safety (Industrial)', value: 'Safety', icon: '🦺', defaultMesh: 60, defaultTwine: 5.0 },
  { label: 'Volleyball', value: 'Volleyball', icon: '🏐', defaultMesh: 100, defaultTwine: 3 },
  { label: 'Barrier', value: 'Barrier', icon: '🛡️', defaultMesh: 120, defaultTwine: 3.5 },
];

export default function Configurator({ onOpenQuoteWithSpec }) {
  const [twine, setTwine] = useState(4);
  const [sport, setSport] = useState('Football');
  const [materialIdx, setMaterialIdx] = useState(0);
  const [meshSize, setMeshSize] = useState(100);

  const twineVisualWidth = Math.max(1, 1 + (twine - 2) * 1.3);

  const activeMaterial = materials[materialIdx] || materials[0];

  // Estimated breaking strength calculation based on twine gauge and polymer
  const estimatedBreakingKgf = Math.round(
    (twine * twine * 11) * (activeMaterial.short?.includes('Nylon') ? 1.25 : 1.0)
  );

  const handleSportSelect = (s) => {
    setSport(s.value);
    setMeshSize(s.defaultMesh);
    setTwine(s.defaultTwine);
  };

  const handleQuoteClick = () => {
    if (onOpenQuoteWithSpec) {
      onOpenQuoteWithSpec({
        sport: `${sport} Custom Netting`,
        thickness: `${twine}mm`,
        material: activeMaterial.name,
        dimensions: `Mesh Aperture: ${meshSize}mm`,
        tensileKgf: `${estimatedBreakingKgf} kgf`,
        notes: `Configured via Live Visualizer: ${sport} | ${activeMaterial.name} | ${twine}mm cord | ${meshSize}mm aperture`
      });
    } else {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="configurator"
      className="relative overflow-hidden bg-neutral-950 py-24 md:py-32 border-b border-white/10"
    >
      {/* Background Ambience & Grid */}
      <div className="absolute inset-0 mesh-overlay opacity-40 pointer-events-none" />
      <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-red-600/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-red-950/20 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-950/40 px-4 py-1.5 shadow-lg shadow-red-950/30">
            <Layers className="h-3.5 w-3.5 text-red-500" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-400">
              Net Specification Configurator
            </span>
          </div>
          
          <h2 className="font-heading text-4xl font-extrabold uppercase tracking-tight text-white md:text-5xl">
            Build Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-600 text-glow-red">Perfect Net</span>
          </h2>
          
          <p className="mx-auto mt-4 max-w-2xl text-base md:text-lg text-neutral-400 font-light leading-relaxed">
            Select your sport, material, and twine thickness to visualize your
            custom net specification in real time with precision engineering tolerances.
          </p>
        </div>

        {/* 2-Column Configurator Layout */}
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] items-start">
          
          {/* Left Controls Panel */}
          <div className="space-y-8 rounded-3xl border border-white/10 bg-neutral-900/70 p-6 md:p-8 backdrop-blur-xl shadow-2xl">
            
            {/* 1. Sport Application */}
            <div>
              <label className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-300">
                <Target className="h-4 w-4 text-red-500" />
                Sport Application
              </label>
              <div className="flex flex-wrap gap-2">
                {sports.map((s) => (
                  <button
                    key={s.value}
                    onClick={() => handleSportSelect(s)}
                    className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition-all cursor-pointer ${
                      sport === s.value
                        ? 'border-red-600 bg-red-600 text-white shadow-lg shadow-red-950/50 scale-[1.02]'
                        : 'border-white/10 bg-neutral-800/60 text-neutral-300 hover:border-neutral-600 hover:text-white hover:bg-neutral-800'
                    }`}
                  >
                    <span>{s.icon}</span>
                    <span>{s.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Material Selection */}
            <div>
              <label className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-300">
                <Layers className="h-4 w-4 text-red-500" />
                Material Selection
              </label>
              <div className="space-y-2.5">
                {materials.map((mat, i) => (
                  <button
                    key={mat.name}
                    onClick={() => setMaterialIdx(i)}
                    className={`flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                      materialIdx === i
                        ? 'border-red-500/80 bg-red-950/20 ring-1 ring-red-500/40 shadow-lg shadow-red-950/30'
                        : 'border-white/10 bg-neutral-800/40 hover:border-white/20 hover:bg-neutral-800/70'
                    }`}
                  >
                    <div
                      className="mt-1 h-4 w-4 shrink-0 rounded-full border-2 transition-all"
                      style={{
                        borderColor: materialIdx === i ? mat.color : '#52525b',
                        backgroundColor: materialIdx === i ? mat.color : 'transparent',
                        boxShadow: materialIdx === i ? `0 0 10px ${mat.color}80` : 'none',
                      }}
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-white">{mat.name}</span>
                        <span
                          className="text-[10px] font-mono px-2 py-0.5 rounded-full border font-semibold"
                          style={{
                            borderColor: `${mat.color}50`,
                            backgroundColor: `${mat.color}15`,
                            color: mat.color,
                          }}
                        >
                          {mat.short}
                        </span>
                      </div>
                      <div className="mt-1 text-xs text-neutral-400 font-light leading-relaxed">
                        {mat.description}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Twine Thickness Slider */}
            <div className="rounded-2xl border border-white/5 bg-neutral-950/40 p-4">
              <div className="mb-3 flex items-center justify-between">
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-300">
                  <Circle className="h-4 w-4 text-red-500" />
                  Twine Thickness
                </label>
                <div className="flex items-baseline gap-1">
                  <span className="font-heading text-2xl font-black text-red-500 font-mono">
                    {twine}
                  </span>
                  <span className="text-xs font-mono text-neutral-400">mm</span>
                </div>
              </div>
              <input
                type="range"
                min={2}
                max={6}
                step={0.5}
                value={twine}
                onChange={(e) => setTwine(Number(e.target.value))}
                className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-red-600"
              />
              <div className="mt-2 flex justify-between text-[11px] font-mono text-neutral-500">
                <span>2.0mm</span>
                <span>3.0mm</span>
                <span>4.0mm</span>
                <span>5.0mm</span>
                <span>6.0mm</span>
              </div>
            </div>

            {/* 4. Mesh Size Slider */}
            <div className="rounded-2xl border border-white/5 bg-neutral-950/40 p-4">
              <div className="mb-3 flex items-center justify-between">
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-300">
                  <Layers className="h-4 w-4 text-red-500" />
                  Mesh Aperture Size
                </label>
                <div className="flex items-baseline gap-1">
                  <span className="font-heading text-2xl font-black text-red-500 font-mono">
                    {meshSize}
                  </span>
                  <span className="text-xs font-mono text-neutral-400">mm</span>
                </div>
              </div>
              <input
                type="range"
                min={30}
                max={150}
                step={5}
                value={meshSize}
                onChange={(e) => setMeshSize(Number(e.target.value))}
                className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-red-600"
              />
              <div className="mt-2 flex justify-between text-[11px] font-mono text-neutral-500">
                <span>30mm</span>
                <span>60mm</span>
                <span>90mm</span>
                <span>120mm</span>
                <span>150mm</span>
              </div>
            </div>

          </div>

          {/* Right Live Preview Panel */}
          <div className="flex flex-col">
            <div className="relative flex-1 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-neutral-900/90 via-neutral-900/60 to-neutral-950 p-6 md:p-8 shadow-2xl backdrop-blur-xl">
              
              {/* Top ambient color reflection */}
              <div 
                className="absolute top-0 right-0 w-72 h-72 rounded-full blur-3xl opacity-20 pointer-events-none transition-all duration-500"
                style={{ backgroundColor: activeMaterial.color }}
              />

              <div className="relative flex h-full flex-col">
                
                {/* Preview Top Header */}
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-400">
                      Live CAD Mesh Preview
                    </span>
                  </div>

                  <span
                    className="rounded-full px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider border transition-colors"
                    style={{
                      backgroundColor: `${activeMaterial.color}20`,
                      borderColor: `${activeMaterial.color}50`,
                      color: activeMaterial.color,
                      boxShadow: `0 0 14px ${activeMaterial.color}30`
                    }}
                  >
                    {activeMaterial.short}
                  </span>
                </div>

                {/* SVG Visualizer Area */}
                <div className="flex flex-1 flex-col items-center justify-center py-6">
                  <div className="relative w-full max-w-md">
                    <svg
                      viewBox="0 0 300 200"
                      className="w-full h-auto rounded-xl transition-all duration-300"
                      style={{ 
                        filter: `drop-shadow(0 0 20px ${activeMaterial.color}35)` 
                      }}
                    >
                      <defs>
                        <pattern
                          id="netConfigPattern"
                          width={Math.max(6, meshSize / 5)}
                          height={Math.max(6, meshSize / 5)}
                          patternUnits="userSpaceOnUse"
                        >
                          <path
                            d={`M 0 0 L ${Math.max(6, meshSize / 5)} 0 M 0 0 L 0 ${Math.max(6, meshSize / 5)}`}
                            stroke={activeMaterial.color}
                            strokeWidth={twineVisualWidth}
                            fill="none"
                            opacity={0.8}
                          />
                        </pattern>
                      </defs>

                      {/* Goal/Barrier Frame Outline */}
                      <rect
                        x="12"
                        y="12"
                        width="276"
                        height="176"
                        rx="8"
                        fill="#0c0c10"
                        stroke="#26262e"
                        strokeWidth="3"
                      />

                      {/* Dynamic Net Pattern Fill */}
                      <rect
                        x="20"
                        y="20"
                        width="260"
                        height="160"
                        rx="4"
                        fill="url(#netConfigPattern)"
                        stroke={activeMaterial.color}
                        strokeWidth="2.5"
                      />

                      {/* Corner Bracket Details */}
                      <path d="M 16 26 L 16 16 L 26 16" stroke="#52525b" strokeWidth="2.5" fill="none" />
                      <path d="M 284 26 L 284 16 L 274 16" stroke="#52525b" strokeWidth="2.5" fill="none" />
                      <path d="M 16 174 L 16 184 L 26 184" stroke="#52525b" strokeWidth="2.5" fill="none" />
                      <path d="M 284 174 L 284 184 L 274 184" stroke="#52525b" strokeWidth="2.5" fill="none" />
                    </svg>

                    {/* Scale Badge Overlay */}
                    <div className="absolute bottom-3 right-5 rounded-md bg-neutral-950/80 px-2.5 py-1 text-[10px] font-mono text-neutral-400 border border-white/10 backdrop-blur-sm">
                      Scale: 1:{Math.round(meshSize / 10)}
                    </div>
                  </div>

                  {/* Calculated Engineering Specs Pill */}
                  <div className="mt-4 flex items-center gap-4 text-xs font-mono text-neutral-400">
                    <span className="flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-red-500" />
                      Tensile Rating: <strong className="text-white">{estimatedBreakingKgf} kgf</strong>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-blue-400" />
                      UV Resistance: <strong className="text-white">500+ kLy</strong>
                    </span>
                  </div>
                </div>

                {/* Specs Data Grid */}
                <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-4">
                  <div className="p-2 rounded-xl bg-neutral-950/40 border border-white/5">
                    <div className="text-[10px] uppercase tracking-wider text-neutral-500 font-mono">
                      Sport
                    </div>
                    <div className="mt-1 font-bold text-white text-sm truncate">{sport}</div>
                  </div>
                  <div className="p-2 rounded-xl bg-neutral-950/40 border border-white/5">
                    <div className="text-[10px] uppercase tracking-wider text-neutral-500 font-mono">
                      Twine
                    </div>
                    <div className="mt-1 font-bold text-white text-sm font-mono">{twine}mm</div>
                  </div>
                  <div className="p-2 rounded-xl bg-neutral-950/40 border border-white/5">
                    <div className="text-[10px] uppercase tracking-wider text-neutral-500 font-mono">
                      Mesh Size
                    </div>
                    <div className="mt-1 font-bold text-white text-sm font-mono">{meshSize}mm</div>
                  </div>
                  <div className="p-2 rounded-xl bg-neutral-950/40 border border-white/5">
                    <div className="text-[10px] uppercase tracking-wider text-neutral-500 font-mono">
                      Material
                    </div>
                    <div className="mt-1 font-bold text-white text-sm truncate">
                      {activeMaterial.short}
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Request Quote Button */}
            <button
              onClick={handleQuoteClick}
              className="group mt-4 flex w-full items-center justify-between rounded-2xl border border-red-600/40 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 px-6 py-4.5 transition-all shadow-xl shadow-red-950/50 hover:shadow-red-900/60 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center text-white">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span className="font-heading font-bold text-white text-sm sm:text-base tracking-wide uppercase">
                  Request Factory Quote for This Configuration
                </span>
              </div>
              <ChevronRight className="h-5 w-5 text-white transition-transform group-hover:translate-x-1.5" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
