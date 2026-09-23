import React, { useState } from 'react';
import { Sliders, Shield, Zap, Check, ArrowRight, Layers, HelpCircle } from 'lucide-react';

const MATERIALS = {
  hdpe: {
    name: 'High-Density Polyethylene (HDPE)',
    badge: 'BEST FOR OUTDOOR STADIUMS',
    uvRating: '500+ kLy UV Stabilized',
    moistureAbsorption: '0.01% (Waterproof)',
    durabilityRating: '10 Years',
    desc: 'Rot-proof virgin HDPE polymers infused with UV-inhibitors. Exceptional weather resistance for outdoor football goals and cricket academies.',
    priceMultiplier: 1.0
  },
  nylon: {
    name: 'Nylon (Polyamide 6)',
    badge: 'MAXIMUM IMPACT SHOCK ABSORPTION',
    uvRating: '350 kLy UV Treated',
    moistureAbsorption: '3.5% (Flexible Strand)',
    durabilityRating: '8 Years',
    desc: 'High elastic memory nylon fibers. Absorbs extreme kinetic impact from high-velocity hockey pucks and football strikes without permanent stretch sag.',
    priceMultiplier: 1.25
  },
  pp: {
    name: 'UV-Treated Braided Polypropylene (PP)',
    badge: 'LIGHTWEIGHT & HIGH TENSILE',
    uvRating: '400 kLy UV Treated',
    moistureAbsorption: '0.05%',
    durabilityRating: '7 Years',
    desc: 'Braided knotless polypropylene netting. Smooth knotless joints reduce drag and surface abrasion while remaining lightweight and durable.',
    priceMultiplier: 1.15
  }
};

const SPORTS = {
  football: { name: 'Football Goal Mesh', defaultSize: 120, icon: '⚽' },
  cricket: { name: 'Cricket Practice Cage', defaultSize: 45, icon: '🏏' },
  hockey: { name: 'Field Hockey Goal', defaultSize: 40, icon: '🏑' },
  volleyball: { name: 'Volleyball Tournament', defaultSize: 100, icon: '🏐' },
  barrier: { name: 'Stadium Barrier Net', defaultSize: 50, icon: '🛡️' }
};

const NetConfigurator = ({ onOpenQuoteWithSpec }) => {
  const [thickness, setThickness] = useState(4.0); // mm
  const [selectedSport, setSelectedSport] = useState('football');
  const [selectedMaterial, setSelectedMaterial] = useState('hdpe');
  const [meshSize, setMeshSize] = useState(SPORTS['football'].defaultSize);
  const [knotType, setKnotType] = useState('double'); // 'double' | 'square' | 'knotless'
  const [customWidth, setCustomWidth] = useState(25); // meters
  const [customHeight, setCustomHeight] = useState(5); // meters

  const materialObj = MATERIALS[selectedMaterial];

  // Engineering calculation formulas based on specified parameters
  const calculateSpecs = () => {
    const area = customWidth * customHeight;
    // Tensile strength grows quadratically with cord thickness (cross-sectional area)
    const baseTensile = 25 * Math.pow(thickness, 1.8); 
    const tensileKgf = Math.round(baseTensile * (selectedMaterial === 'nylon' ? 1.2 : 1.0));
    
    // Weight per sq meter in grams
    const densityFactor = selectedMaterial === 'nylon' ? 1.14 : selectedMaterial === 'pp' ? 0.91 : 0.96;
    const weightPerSqm = Math.round((thickness * thickness * 18 * densityFactor * (100 / meshSize)));
    const totalWeightKg = ((weightPerSqm * area) / 1000).toFixed(1);

    // Price estimate per sq meter ($)
    const basePriceSqm = (thickness * 1.25) * (100 / meshSize * 0.4) * materialObj.priceMultiplier;
    const priceSqm = Math.max(1.8, basePriceSqm).toFixed(2);
    const totalPriceEst = Math.round(priceSqm * area);

    return {
      tensileKgf,
      weightPerSqm,
      totalWeightKg,
      priceSqm,
      totalPriceEst,
      area
    };
  };

  const specs = calculateSpecs();

  const handleSportChange = (sportKey) => {
    setSelectedSport(sportKey);
    setMeshSize(SPORTS[sportKey].defaultSize);
  };

  const handleQuoteClick = () => {
    onOpenQuoteWithSpec({
      sport: SPORTS[selectedSport].name,
      material: materialObj.name,
      thickness: `${thickness}mm`,
      meshSize: `${meshSize}mm`,
      knotType: knotType.toUpperCase(),
      dimensions: `${customWidth}m x ${customHeight}m (${specs.area} sq m)`,
      tensileKgf: `${specs.tensileKgf} kgf`,
      estimatedPrice: `$${specs.totalPriceEst}`
    });
  };

  return (
    <section id="configurator" className="relative w-full py-24 bg-neutral-900 border-b border-white/10">
      {/* Background Net Pattern */}
      <div className="absolute inset-0 net-grid-bg opacity-30 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-bold uppercase tracking-widest mb-4">
            <Sliders className="w-3.5 h-3.5" />
            <span>Interactive Engineering Tool</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white uppercase tracking-tight font-heading mb-4">
            Net Specification <span className="text-red-500">Configurator</span>
          </h2>
          <p className="text-neutral-400 text-sm md:text-base font-light">
            Customize cord thickness, mesh aperture size, material polymers, and dimensions. Get instant tensile metrics and custom B2B manufacturing quotes.
          </p>
        </div>

        {/* Configurator Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Controls Column (7 Cols) */}
          <div className="lg:col-span-7 space-y-8 glass-panel p-6 sm:p-8 rounded-2xl border-white/10">
            
            {/* 1. Sport Application Selection */}
            <div>
              <label className="block text-xs font-bold uppercase text-neutral-300 tracking-wider mb-3 flex items-center justify-between">
                <span>1. Select Sport Application</span>
                <span className="text-red-400 font-mono text-[11px]">Filter Mesh Specs</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {Object.entries(SPORTS).map(([key, sport]) => (
                  <button
                    key={key}
                    onClick={() => handleSportChange(key)}
                    className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all ${
                      selectedSport === key
                        ? 'bg-red-600/20 border-red-500 text-white shadow-lg shadow-red-950/40'
                        : 'bg-neutral-950/50 border-white/10 text-neutral-400 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    <span className="text-xl">{sport.icon}</span>
                    <span className="text-xs font-semibold">{sport.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Twine Cord Thickness Slider (2mm - 6mm) */}
            <div className="bg-neutral-950/60 p-5 rounded-xl border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase text-neutral-200 tracking-wider">
                  2. Twine Cord Thickness Gauge
                </label>
                <span className="text-2xl font-black font-heading text-red-500 font-mono">
                  {thickness.toFixed(1)} <span className="text-sm text-neutral-400 font-normal">mm</span>
                </span>
              </div>

              <input
                type="range"
                min="2.0"
                max="6.0"
                step="0.5"
                value={thickness}
                onChange={(e) => setThickness(parseFloat(e.target.value))}
                className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-red-600 mb-4"
              />

              {/* Twine Cross Section Visualizer */}
              <div className="flex items-center justify-between bg-neutral-900/90 p-4 rounded-lg border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-neutral-950 border border-red-500/40 flex items-center justify-center relative overflow-hidden">
                    {/* Render visual strand bundle based on thickness */}
                    <div className="flex flex-wrap items-center justify-center gap-0.5 p-1">
                      {Array.from({ length: Math.round(thickness * 4) }).map((_, i) => (
                        <div 
                          key={i} 
                          className="w-1.5 h-1.5 rounded-full bg-red-500" 
                          style={{ opacity: 0.5 + (i % 2) * 0.5 }}
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">
                      {thickness <= 2.5 ? '24-Ply Twisted Strand' : thickness <= 4.0 ? '36-Ply High Braided' : '48-Ply Heavy Duty Core'}
                    </div>
                    <div className="text-[11px] text-neutral-400">
                      Cross-section diameter: {thickness}mm | High durability tensile core
                    </div>
                  </div>
                </div>
                <div className="text-right font-mono text-xs text-neutral-300 hidden sm:block">
                  <div className="text-red-400 font-bold">~{specs.tensileKgf} kgf</div>
                  <div className="text-[10px] text-neutral-500">Break Strength</div>
                </div>
              </div>
            </div>

            {/* 3. Material Selection */}
            <div>
              <label className="block text-xs font-bold uppercase text-neutral-300 tracking-wider mb-3">
                3. Raw Material Polymer
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {Object.entries(MATERIALS).map(([key, mat]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedMaterial(key)}
                    className={`p-4 rounded-xl border text-left flex flex-col justify-between transition-all ${
                      selectedMaterial === key
                        ? 'bg-red-600/20 border-red-500 text-white shadow-lg shadow-red-950/40'
                        : 'bg-neutral-950/50 border-white/10 text-neutral-400 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold text-white mb-1">{mat.name}</div>
                      <div className="text-[10px] text-red-400 font-mono font-semibold">{mat.badge}</div>
                    </div>
                    <div className="mt-3 text-[10px] text-neutral-400 border-t border-white/10 pt-2 flex items-center justify-between">
                      <span>UV Rating:</span>
                      <span className="text-white font-mono">{mat.uvRating.split(' ')[0]}</span>
                    </div>
                  </button>
                ))}
              </div>
              <p className="text-xs text-neutral-400 mt-3 italic bg-white/5 p-3 rounded-lg border border-white/5">
                ℹ️ {materialObj.desc}
              </p>
            </div>

            {/* 4. Mesh Hole Aperture & Knot Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-neutral-300 tracking-wider mb-2">
                  Mesh Aperture Size ({meshSize}mm)
                </label>
                <select
                  value={meshSize}
                  onChange={(e) => setMeshSize(parseInt(e.target.value))}
                  className="w-full bg-neutral-950 text-white border border-white/15 rounded-xl p-3 text-xs focus:outline-none focus:border-red-500 font-mono"
                >
                  <option value={40}>40mm x 40mm (Hockey / Anti-Puck)</option>
                  <option value={45}>45mm x 45mm (Cricket Academy Cage)</option>
                  <option value={100}>100mm x 100mm (Volleyball Standard)</option>
                  <option value={120}>120mm x 120mm (Football Stadium Goal)</option>
                  <option value={150}>150mm x 150mm (Perimeter Barrier Net)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-neutral-300 tracking-wider mb-2">
                  Knot Weave Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setKnotType('double')}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all ${
                      knotType === 'double'
                        ? 'bg-red-600 text-white border-red-500'
                        : 'bg-neutral-950 text-neutral-400 border-white/10 hover:text-white'
                    }`}
                  >
                    Double Knotted
                  </button>
                  <button
                    onClick={() => setKnotType('knotless')}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all ${
                      knotType === 'knotless'
                        ? 'bg-red-600 text-white border-red-500'
                        : 'bg-neutral-950 text-neutral-400 border-white/10 hover:text-white'
                    }`}
                  >
                    Knotless Weave
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Right Live Spec & Quote Summary Card (5 Cols) */}
          <div className="lg:col-span-5 sticky top-24 space-y-6">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-red-500/30 relative overflow-hidden shadow-2xl">
              
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div>
                  <h3 className="text-xl font-bold uppercase font-heading text-white">Live Spec Summary</h3>
                  <p className="text-xs text-neutral-400">KR Sialkot B2B Manufacturing Engine</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-500">
                  <Zap className="w-5 h-5" />
                </div>
              </div>

              {/* Specs Metrics List */}
              <div className="space-y-4 text-xs">
                
                <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl">
                  <span className="text-neutral-400">Sport Application</span>
                  <span className="font-bold text-white flex items-center gap-1.5">
                    <span>{SPORTS[selectedSport].icon}</span>
                    <span>{SPORTS[selectedSport].name}</span>
                  </span>
                </div>

                <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl">
                  <span className="text-neutral-400">Tensile Breaking Strength</span>
                  <span className="font-extrabold text-red-400 font-mono text-sm">{specs.tensileKgf} kgf / strand</span>
                </div>

                <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl">
                  <span className="text-neutral-400">Weight per Square Meter</span>
                  <span className="font-bold text-white font-mono">{specs.weightPerSqm} g / m²</span>
                </div>

                <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl">
                  <span className="text-neutral-400">Weather & UV Lifespan</span>
                  <span className="font-bold text-emerald-400 font-mono">{materialObj.durabilityRating}</span>
                </div>

                {/* Dimensions Input */}
                <div className="bg-neutral-950 p-4 rounded-xl border border-white/10 space-y-3">
                  <div className="flex justify-between text-neutral-300 font-semibold">
                    <span>Custom Roll Dimensions</span>
                    <span className="text-red-400 font-mono">{specs.area} m²</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="text-[10px] text-neutral-500 block mb-1">Length (Meters)</span>
                      <input
                        type="number"
                        min="1"
                        max="200"
                        value={customWidth}
                        onChange={(e) => setCustomWidth(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-full bg-neutral-900 border border-white/15 rounded-lg p-2 text-white text-xs font-mono text-center"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-neutral-500 block mb-1">Width (Meters)</span>
                      <input
                        type="number"
                        min="1"
                        max="50"
                        value={customHeight}
                        onChange={(e) => setCustomHeight(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-full bg-neutral-900 border border-white/15 rounded-lg p-2 text-white text-xs font-mono text-center"
                      />
                    </div>
                  </div>
                </div>

                {/* Pricing Estimate */}
                <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] text-neutral-400">Estimated Unit Cost</div>
                    <div className="text-2xl font-black font-heading text-white">
                      ${specs.totalPriceEst} <span className="text-xs text-neutral-500 font-normal">(${(specs.priceSqm)}/m²)</span>
                    </div>
                  </div>
                  <div className="text-right text-[10px] text-neutral-400">
                    Bulk discount on<br />orders &gt; 500 m²
                  </div>
                </div>

              </div>

              {/* Action Button */}
              <button
                onClick={handleQuoteClick}
                className="w-full mt-6 py-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-xl shadow-red-950/60 transition-all hover:scale-[1.02]"
              >
                <span>Request B2B Quote with these Specs</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default NetConfigurator;
