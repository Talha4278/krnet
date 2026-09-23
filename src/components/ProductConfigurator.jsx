import React, { useState, useMemo } from 'react';
import { Sliders, Shield, Zap, Check, ArrowRight, CheckCircle2 } from 'lucide-react';

const RAW_MATERIALS = {
  hdpe: {
    name: 'UV-Treated Virgin HDPE',
    badge: 'BEST FOR OUTDOOR STADIUMS',
    uvRating: '500+ kLy UV Stabilized',
    moistureAbsorption: '0.01% (Waterproof)',
    durabilityRating: '10 Years',
    desc: 'Virgin high-density polyethylene polymer with carbon UV masterbatch. Impervious to water absorption, rot, and severe frost.',
    priceMultiplier: 1.0
  },
  nylon: {
    name: 'High-Elasticity Nylon 6',
    badge: 'MAXIMUM IMPACT SHOCK ABSORPTION',
    uvRating: '380 kLy UV Treated',
    moistureAbsorption: '3.5% (High Elastic Flex)',
    durabilityRating: '8 Years',
    desc: 'Deep elastic elongation fibers that absorb extreme kinetic velocity from close-range strikes without plastic deformation or sagging.',
    priceMultiplier: 1.25
  },
  pp: {
    name: 'Braided Polypropylene (PP)',
    badge: 'LIGHTWEIGHT & KNOTLESS SMOOTH',
    uvRating: '420 kLy UV Treated',
    moistureAbsorption: '0.05% (Lightweight)',
    durabilityRating: '7 Years',
    desc: 'Ultra-smooth high-tenacity braided polypropylene. Exceptional knot stability, low drag, and easy handling.',
    priceMultiplier: 1.15
  }
};

const ProductConfigurator = ({ product, onOpenQuoteWithSpec, theme = 'light' }) => {
  const cfg = product.configuratorOptions || {};
  const configuratorType = product.configuratorType || 'football';
  const isLight = theme === 'light';

  // Common configuration state
  const [selectedTwine, setSelectedTwine] = useState(
    cfg.twineOptions?.find(t => t.gauge === parseFloat(product.twineThickness)) || cfg.twineOptions?.[1] || { gauge: 4.0, multiplier: 1.0, breakKgf: 200 }
  );
  const [selectedMaterial, setSelectedMaterial] = useState(cfg.materials?.[0] || 'hdpe');
  const [selectedColor, setSelectedColor] = useState(cfg.colors?.[0] || 'Pure White');

  // Sport-specific states
  // Football
  const [goalPreset, setGoalPreset] = useState(cfg.dimensionPresets?.[0]?.id || '11v11');
  const [customGoalW, setCustomGoalW] = useState(7.32);
  const [customGoalH, setCustomGoalH] = useState(2.44);
  const [customGoalD, setCustomGoalD] = useState(1.80);
  const [meshStyle, setMeshStyle] = useState(cfg.meshStyles?.[0]?.id || 'hex');
  const [boxNetProfile, setBoxNetProfile] = useState(true);

  // Cricket
  const [cricketPreset, setCricketPreset] = useState(cfg.dimensionPresets?.[0]?.id || 'single-12');
  const [cricketL, setCricketL] = useState(12);
  const [cricketW, setCricketW] = useState(3.6);
  const [cricketH, setCricketH] = useState(3.0);
  const [cricketMesh, setCricketMesh] = useState('45mm');
  const [includeBaffle, setIncludeBaffle] = useState(true);
  const [includeRoof, setIncludeRoof] = useState(true);

  // Hockey
  const [hockeyPreset, setHockeyPreset] = useState(cfg.dimensionPresets?.[0]?.id || 'fih-standard');
  const [hockeyW, setHockeyW] = useState(3.66);
  const [hockeyH, setHockeyH] = useState(2.14);
  const [hockeyD, setHockeyD] = useState(1.20);
  const [hockeyMesh, setHockeyMesh] = useState('40mm');
  const [includeWearSkirt, setIncludeWearSkirt] = useState(true);

  // Volleyball
  const [volleyPreset, setVolleyPreset] = useState(cfg.dimensionPresets?.[0]?.id || 'fivb-indoor');
  const [volleyL, setVolleyL] = useState(9.5);
  const [headbandType, setHeadbandType] = useState('3-inch Heavy Vinyl Canvas');
  const [cableType, setCableType] = useState('PVC-Coated Steel Wire Rope (11.5m)');
  const [antennaPockets, setAntennaPockets] = useState(true);

  // Stadium Barrier
  const [barrierPreset, setBarrierPreset] = useState(cfg.dimensionPresets?.[0]?.id || 'perimeter-50');
  const [barrierL, setBarrierL] = useState(50);
  const [barrierH, setBarrierH] = useState(6);
  const [barrierMesh, setBarrierMesh] = useState('100mm');
  const [flameRetardant, setFlameRetardant] = useState(false);
  const [borderRopeGauge, setBorderRopeGauge] = useState('10mm Heavy Machine-Overlocked');

  const materialObj = RAW_MATERIALS[selectedMaterial] || RAW_MATERIALS.hdpe;

  // Dynamic engineering calculation
  const calculations = useMemo(() => {
    let area = 0;
    let unitLabel = 'per pair';
    let basePrice = 85;
    let totalWeight = 8.4;
    let tensileKgf = selectedTwine.breakKgf || 220;

    if (configuratorType === 'football') {
      const presetObj = cfg.dimensionPresets?.find(p => p.id === goalPreset);
      const w = goalPreset === 'custom' ? customGoalW : presetObj?.width || 7.32;
      const h = goalPreset === 'custom' ? customGoalH : presetObj?.height || 2.44;
      const d = goalPreset === 'custom' ? customGoalD : presetObj?.depth || 1.80;
      
      area = Math.round(2 * (w * h + 2 * (0.5 * h * d + h * d) + w * d));
      unitLabel = 'per pair of goals (2 nets)';
      basePrice = Math.round(110 * selectedTwine.multiplier * materialObj.priceMultiplier * (meshStyle === 'hex' ? 1.15 : 1.0));
      totalWeight = (area * selectedTwine.gauge * 0.08).toFixed(1);
      tensileKgf = Math.round(selectedTwine.breakKgf * (selectedMaterial === 'nylon' ? 1.15 : 1.0));

      return {
        area,
        unitLabel,
        estimatedPrice: basePrice,
        totalWeight,
        tensileKgf,
        dimensionsDesc: `${w}m (W) x ${h}m (H) x ${d}m (D)`,
        summaryText: `${product.name} [${presetObj?.label || 'Custom'}] - ${selectedTwine.gauge}mm ${meshStyle.toUpperCase()} Weave (${selectedColor})`
      };
    } 
    else if (configuratorType === 'cricket') {
      const presetObj = cfg.dimensionPresets?.find(p => p.id === cricketPreset);
      const l = cricketPreset === 'custom' ? cricketL : presetObj?.length || 12;
      const w = cricketPreset === 'custom' ? cricketW : presetObj?.width || 3.6;
      const h = cricketPreset === 'custom' ? cricketH : presetObj?.height || 3.0;

      area = Math.round((2 * l * h) + (w * h) + (includeRoof ? (l * w) : 0));
      unitLabel = 'complete cage enclosure';
      const baffleCost = includeBaffle ? 45 : 0;
      const pricePerSqm = (1.95 * selectedTwine.multiplier * materialObj.priceMultiplier * (cricketMesh === '40mm' ? 1.2 : 1.0));
      basePrice = Math.round(area * pricePerSqm + baffleCost);
      totalWeight = ((area * (selectedTwine.gauge * selectedTwine.gauge * 22)) / 1000).toFixed(1);
      tensileKgf = Math.round(selectedTwine.breakKgf * (selectedMaterial === 'nylon' ? 1.12 : 1.0));

      return {
        area,
        unitLabel,
        estimatedPrice: basePrice,
        totalWeight,
        tensileKgf,
        dimensionsDesc: `${l}m (L) x ${w}m (W) x ${h}m (H) [${area} m²]`,
        summaryText: `${product.name} [${l}m x ${w}m Tunnel] - ${selectedTwine.gauge}mm ${cricketMesh} Mesh (${selectedColor})`
      };
    }
    else if (configuratorType === 'hockey') {
      const presetObj = cfg.dimensionPresets?.find(p => p.id === hockeyPreset);
      const w = hockeyPreset === 'custom' ? hockeyW : presetObj?.width || 3.66;
      const h = hockeyPreset === 'custom' ? hockeyH : presetObj?.height || 2.14;
      const d = hockeyPreset === 'custom' ? hockeyD : presetObj?.depth || 1.20;

      area = Math.round(w * h + 2 * (h * d) + w * d);
      unitLabel = 'per goal set';
      const skirtCost = includeWearSkirt ? 25 : 0;
      basePrice = Math.round((95 * selectedTwine.multiplier * materialObj.priceMultiplier) + skirtCost);
      totalWeight = (area * selectedTwine.gauge * 0.12).toFixed(1);
      tensileKgf = Math.round(selectedTwine.breakKgf * (selectedMaterial === 'nylon' ? 1.15 : 1.0));

      return {
        area,
        unitLabel,
        estimatedPrice: basePrice,
        totalWeight,
        tensileKgf,
        dimensionsDesc: `${w}m (W) x ${h}m (H) x ${d}m (D)`,
        summaryText: `${product.name} [${presetObj?.label || 'Custom'}] - ${selectedTwine.gauge}mm (${selectedColor})`
      };
    }
    else if (configuratorType === 'volleyball') {
      const presetObj = cfg.dimensionPresets?.find(p => p.id === volleyPreset);
      const l = volleyPreset === 'custom' ? volleyL : presetObj?.length || 9.5;
      const h = 1.0;
      area = Math.round(l * h);
      unitLabel = 'per competition net';
      basePrice = Math.round(75 * selectedTwine.multiplier * (cableType.includes('Kevlar') ? 1.2 : 1.0));
      totalWeight = 3.8;
      tensileKgf = selectedTwine.breakKgf;

      return {
        area,
        unitLabel,
        estimatedPrice: basePrice,
        totalWeight,
        tensileKgf,
        dimensionsDesc: `${l}m (L) x 1.0m (H)`,
        summaryText: `${product.name} [${l}m Net] - ${selectedTwine.gauge}mm with ${headbandType}`
      };
    }
    else {
      const presetObj = cfg.dimensionPresets?.find(p => p.id === barrierPreset);
      const l = barrierPreset === 'custom' ? barrierL : presetObj?.length || 50;
      const h = barrierPreset === 'custom' ? barrierH : presetObj?.height || 6;
      area = Math.round(l * h);
      unitLabel = `per ${area} m² perimeter run`;
      const frMultiplier = flameRetardant ? 1.25 : 1.0;
      const apertureFactor = barrierMesh === '25mm' ? 1.8 : barrierMesh === '45mm' ? 1.3 : 1.0;
      const pricePerSqm = (1.45 * selectedTwine.multiplier * materialObj.priceMultiplier * apertureFactor * frMultiplier);
      basePrice = Math.round(area * pricePerSqm);
      totalWeight = (area * selectedTwine.gauge * 0.05).toFixed(1);
      tensileKgf = Math.round(selectedTwine.breakKgf * (selectedMaterial === 'nylon' ? 1.15 : 1.0));

      return {
        area,
        unitLabel,
        estimatedPrice: basePrice,
        totalWeight,
        tensileKgf,
        dimensionsDesc: `${l}m (Length) x ${h}m (Height) = ${area} m²`,
        summaryText: `${product.name} [${l}m x ${h}m Barrier] - ${selectedTwine.gauge}mm ${barrierMesh} Mesh (${selectedColor})`
      };
    }
  }, [
    configuratorType, goalPreset, customGoalW, customGoalH, customGoalD, meshStyle, boxNetProfile,
    cricketPreset, cricketL, cricketW, cricketH, cricketMesh, includeBaffle, includeRoof,
    hockeyPreset, hockeyW, hockeyH, hockeyD, hockeyMesh, includeWearSkirt,
    volleyPreset, volleyL, headbandType, cableType, antennaPockets,
    barrierPreset, barrierL, barrierH, barrierMesh, flameRetardant, borderRopeGauge,
    selectedTwine, selectedMaterial, selectedColor, materialObj, cfg, product.name
  ]);

  const handleRequestQuote = () => {
    onOpenQuoteWithSpec({
      sport: product.name,
      material: materialObj.name,
      thickness: `${selectedTwine.gauge}mm`,
      meshSize: product.specs?.meshSize || 'Standard Sport Mesh',
      color: selectedColor,
      dimensions: calculations.dimensionsDesc,
      tensileKgf: `${calculations.tensileKgf} kgf / strand`,
      estimatedPrice: `$${calculations.estimatedPrice}`,
      notes: `Custom Engineered Specification for ${product.name}: ${calculations.summaryText}. Weight: ~${calculations.totalWeight}kg.`
    });
  };

  return (
    <div 
      id="product-configurator" 
      className={`p-6 sm:p-10 rounded-3xl relative overflow-hidden transition-all ${
        isLight
          ? 'bg-white border border-slate-200 shadow-xl text-neutral-900'
          : 'glass-panel border-red-500/30 text-white shadow-2xl'
      }`}
    >
      {/* Header */}
      <div className={`flex flex-col md:flex-row md:items-center justify-between pb-6 mb-8 border-b gap-4 ${
        isLight ? 'border-slate-200' : 'border-white/10'
      }`}>
        <div>
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider mb-2 ${
            isLight
              ? 'bg-red-100 border border-red-300 text-red-700'
              : 'bg-red-600/20 border border-red-500/40 text-red-400'
          }`}>
            <Sliders className="w-3.5 h-3.5" />
            <span>Dedicated {product.category} Engineering Configurator</span>
          </div>
          <h3 className={`text-2xl sm:text-3xl font-black uppercase font-heading tracking-tight ${
            isLight ? 'text-neutral-950' : 'text-white'
          }`}>
            Customize <span className="text-red-600">{product.name}</span>
          </h3>
          <p className={`text-xs font-light mt-1 ${isLight ? 'text-neutral-600' : 'text-neutral-400'}`}>
            Configure custom goal frame sizing, twine gauge, polymer weave, and get live tensile strength and B2B pricing.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className={`px-3 py-1 rounded-xl font-mono text-xs border ${
            isLight ? 'bg-slate-100 border-slate-200 text-neutral-800' : 'bg-neutral-900 border-white/10 text-white'
          }`}>
            Ref: <span className="text-red-600 font-bold">{product.id.toUpperCase()}</span>
          </span>
        </div>
      </div>

      {/* Configurator 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-6">

          {/* 1. Dimension Presets / Sizing */}
          <div className={`p-5 rounded-2xl border ${
            isLight ? 'bg-slate-50 border-slate-200' : 'bg-neutral-950/60 border-white/10'
          }`}>
            <label className={`block text-xs font-bold uppercase tracking-wider mb-3 flex items-center justify-between ${
              isLight ? 'text-neutral-900' : 'text-neutral-200'
            }`}>
              <span>1. Goal / Enclosure Dimension Preset</span>
              <span className="text-red-600 font-mono text-[11px]">Factory Sized</span>
            </label>

            {/* Presets Button Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
              {cfg.dimensionPresets?.map(preset => {
                const isSelected = (
                  configuratorType === 'football' ? goalPreset === preset.id :
                  configuratorType === 'cricket' ? cricketPreset === preset.id :
                  configuratorType === 'hockey' ? hockeyPreset === preset.id :
                  configuratorType === 'volleyball' ? volleyPreset === preset.id :
                  barrierPreset === preset.id
                );
                return (
                  <button
                    key={preset.id}
                    onClick={() => {
                      if (configuratorType === 'football') setGoalPreset(preset.id);
                      else if (configuratorType === 'cricket') setCricketPreset(preset.id);
                      else if (configuratorType === 'hockey') setHockeyPreset(preset.id);
                      else if (configuratorType === 'volleyball') setVolleyPreset(preset.id);
                      else setBarrierPreset(preset.id);
                    }}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all ${
                      isSelected
                        ? 'bg-red-600 border-red-600 text-white shadow-md'
                        : isLight
                          ? 'bg-white border-slate-200 text-neutral-700 hover:text-neutral-950 hover:border-slate-300'
                          : 'bg-neutral-900/60 border-white/10 text-neutral-400 hover:text-white hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs">{preset.label}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Custom Dimensional Sliders / Inputs if custom selected */}
            {((configuratorType === 'football' && goalPreset === 'custom') ||
              (configuratorType === 'cricket' && cricketPreset === 'custom') ||
              (configuratorType === 'hockey' && hockeyPreset === 'custom') ||
              (configuratorType === 'volleyball' && volleyPreset === 'custom') ||
              (configuratorType === 'barrier' && barrierPreset === 'custom')) && (
              <div className={`mt-4 p-4 rounded-xl border space-y-3 ${
                isLight ? 'bg-white border-slate-200' : 'bg-neutral-900 border-white/10'
              }`}>
                <span className="text-[11px] font-bold text-red-600 uppercase tracking-wider block">
                  Define Custom Measurements (Meters):
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {configuratorType === 'football' && (
                    <>
                      <div>
                        <span className="text-[10px] text-neutral-500 block mb-1">Width (m)</span>
                        <input
                          type="number"
                          step="0.1"
                          value={customGoalW}
                          onChange={(e) => setCustomGoalW(parseFloat(e.target.value) || 1)}
                          className={`w-full rounded-lg p-2 font-mono text-xs text-center border ${
                            isLight ? 'bg-slate-50 border-slate-300 text-neutral-900' : 'bg-neutral-950 border-white/15 text-white'
                          }`}
                        />
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-500 block mb-1">Height (m)</span>
                        <input
                          type="number"
                          step="0.1"
                          value={customGoalH}
                          onChange={(e) => setCustomGoalH(parseFloat(e.target.value) || 1)}
                          className={`w-full rounded-lg p-2 font-mono text-xs text-center border ${
                            isLight ? 'bg-slate-50 border-slate-300 text-neutral-900' : 'bg-neutral-950 border-white/15 text-white'
                          }`}
                        />
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-500 block mb-1">Depth (m)</span>
                        <input
                          type="number"
                          step="0.1"
                          value={customGoalD}
                          onChange={(e) => setCustomGoalD(parseFloat(e.target.value) || 1)}
                          className={`w-full rounded-lg p-2 font-mono text-xs text-center border ${
                            isLight ? 'bg-slate-50 border-slate-300 text-neutral-900' : 'bg-neutral-950 border-white/15 text-white'
                          }`}
                        />
                      </div>
                    </>
                  )}

                  {configuratorType === 'cricket' && (
                    <>
                      <div>
                        <span className="text-[10px] text-neutral-500 block mb-1">Length (m)</span>
                        <input
                          type="number"
                          min="5"
                          max="40"
                          value={cricketL}
                          onChange={(e) => setCricketL(parseInt(e.target.value) || 5)}
                          className={`w-full rounded-lg p-2 font-mono text-xs text-center border ${
                            isLight ? 'bg-slate-50 border-slate-300 text-neutral-900' : 'bg-neutral-950 border-white/15 text-white'
                          }`}
                        />
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-500 block mb-1">Width (m)</span>
                        <input
                          type="number"
                          min="3"
                          max="20"
                          value={cricketW}
                          onChange={(e) => setCricketW(parseFloat(e.target.value) || 3)}
                          className={`w-full rounded-lg p-2 font-mono text-xs text-center border ${
                            isLight ? 'bg-slate-50 border-slate-300 text-neutral-900' : 'bg-neutral-950 border-white/15 text-white'
                          }`}
                        />
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-500 block mb-1">Height (m)</span>
                        <input
                          type="number"
                          min="2.5"
                          max="5"
                          step="0.1"
                          value={cricketH}
                          onChange={(e) => setCricketH(parseFloat(e.target.value) || 2.5)}
                          className={`w-full rounded-lg p-2 font-mono text-xs text-center border ${
                            isLight ? 'bg-slate-50 border-slate-300 text-neutral-900' : 'bg-neutral-950 border-white/15 text-white'
                          }`}
                        />
                      </div>
                    </>
                  )}

                  {configuratorType === 'hockey' && (
                    <>
                      <div>
                        <span className="text-[10px] text-neutral-500 block mb-1">Width (m)</span>
                        <input
                          type="number"
                          step="0.1"
                          value={hockeyW}
                          onChange={(e) => setHockeyW(parseFloat(e.target.value) || 1)}
                          className={`w-full rounded-lg p-2 font-mono text-xs text-center border ${
                            isLight ? 'bg-slate-50 border-slate-300 text-neutral-900' : 'bg-neutral-950 border-white/15 text-white'
                          }`}
                        />
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-500 block mb-1">Height (m)</span>
                        <input
                          type="number"
                          step="0.1"
                          value={hockeyH}
                          onChange={(e) => setHockeyH(parseFloat(e.target.value) || 1)}
                          className={`w-full rounded-lg p-2 font-mono text-xs text-center border ${
                            isLight ? 'bg-slate-50 border-slate-300 text-neutral-900' : 'bg-neutral-950 border-white/15 text-white'
                          }`}
                        />
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-500 block mb-1">Depth (m)</span>
                        <input
                          type="number"
                          step="0.1"
                          value={hockeyD}
                          onChange={(e) => setHockeyD(parseFloat(e.target.value) || 1)}
                          className={`w-full rounded-lg p-2 font-mono text-xs text-center border ${
                            isLight ? 'bg-slate-50 border-slate-300 text-neutral-900' : 'bg-neutral-950 border-white/15 text-white'
                          }`}
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 2. Twine Thickness Gauge Selector */}
          <div className={`p-5 rounded-2xl border ${
            isLight ? 'bg-slate-50 border-slate-200' : 'bg-neutral-950/60 border-white/10'
          }`}>
            <div className="flex items-center justify-between mb-3">
              <label className={`text-xs font-bold uppercase tracking-wider ${
                isLight ? 'text-neutral-900' : 'text-neutral-200'
              }`}>
                2. Select Twine Cord Gauge
              </label>
              <span className="text-2xl font-black font-heading text-red-600 font-mono">
                {selectedTwine.gauge.toFixed(1)} <span className="text-sm text-neutral-500 font-normal">mm</span>
              </span>
            </div>

            {/* Twine Options Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
              {cfg.twineOptions?.map((twine) => (
                <button
                  key={twine.gauge}
                  onClick={() => setSelectedTwine(twine)}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    selectedTwine.gauge === twine.gauge
                      ? 'bg-red-600 text-white border-red-600 shadow-md'
                      : isLight
                        ? 'bg-white border-slate-200 text-neutral-700 hover:border-slate-400'
                        : 'bg-neutral-900 border-white/10 text-neutral-400 hover:text-white hover:border-white/20'
                  }`}
                >
                  <div className="text-sm font-black font-mono">{twine.gauge}mm</div>
                  <div className="text-[9px] mt-1 opacity-80">{twine.breakKgf} kgf</div>
                </button>
              ))}
            </div>

            {/* Visual Cross-Section Visualizer */}
            <div className={`flex items-center justify-between p-4 rounded-xl border ${
              isLight ? 'bg-white border-slate-200' : 'bg-neutral-900/90 border-white/5'
            }`}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-slate-900 border border-red-500/40 flex items-center justify-center relative overflow-hidden">
                  <div className="flex flex-wrap items-center justify-center gap-0.5 p-1">
                    {Array.from({ length: Math.round(selectedTwine.gauge * 4) }).map((_, i) => (
                      <div 
                        key={i} 
                        className="w-1.5 h-1.5 rounded-full bg-red-500" 
                        style={{ opacity: 0.5 + (i % 2) * 0.5 }}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <div className={`text-xs font-bold ${isLight ? 'text-neutral-950' : 'text-white'}`}>{selectedTwine.label}</div>
                  <div className={`text-[10px] ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
                    Calculated Break Force: ~{calculations.tensileKgf} kgf per braided strand
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Sport-Specific Attributes & Accessories */}
          <div className={`p-5 rounded-2xl border space-y-4 ${
            isLight ? 'bg-slate-50 border-slate-200' : 'bg-neutral-950/60 border-white/10'
          }`}>
            <label className={`block text-xs font-bold uppercase tracking-wider ${
              isLight ? 'text-neutral-900' : 'text-neutral-200'
            }`}>
              3. Sport Engineering Specifications
            </label>

            {/* Football Specific */}
            {configuratorType === 'football' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className={`text-[11px] font-semibold block mb-2 ${isLight ? 'text-neutral-700' : 'text-neutral-300'}`}>Mesh Pattern:</span>
                  <div className="grid grid-cols-2 gap-2">
                    {cfg.meshStyles?.map((style) => (
                      <button
                        key={style.id}
                        onClick={() => setMeshStyle(style.id)}
                        className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                          meshStyle === style.id
                            ? 'bg-red-600 text-white border-red-600'
                            : isLight
                              ? 'bg-white text-neutral-700 border-slate-200 hover:border-slate-400'
                              : 'bg-neutral-900 text-neutral-400 border-white/10 hover:text-white'
                        }`}
                      >
                        {style.id === 'hex' ? 'Hexagonal Hex' : 'Square Box'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className={`text-[11px] font-semibold block mb-2 ${isLight ? 'text-neutral-700' : 'text-neutral-300'}`}>Goal Net Back Profile:</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setBoxNetProfile(true)}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                        boxNetProfile
                          ? 'bg-red-600 text-white border-red-600'
                          : isLight
                            ? 'bg-white text-neutral-700 border-slate-200 hover:border-slate-400'
                            : 'bg-neutral-900 text-neutral-400 border-white/10 hover:text-white'
                      }`}
                    >
                      Box Net (Full Depth)
                    </button>
                    <button
                      onClick={() => setBoxNetProfile(false)}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                        !boxNetProfile
                          ? 'bg-red-600 text-white border-red-600'
                          : isLight
                            ? 'bg-white text-neutral-700 border-slate-200 hover:border-slate-400'
                            : 'bg-neutral-900 text-neutral-400 border-white/10 hover:text-white'
                      }`}
                    >
                      Standard Triangle
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Cricket Specific */}
            {configuratorType === 'cricket' && (
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <span className={`text-[11px] font-semibold block mb-1 ${isLight ? 'text-neutral-700' : 'text-neutral-300'}`}>Aperture Size:</span>
                    <select
                      value={cricketMesh}
                      onChange={(e) => setCricketMesh(e.target.value)}
                      className={`w-full border rounded-xl p-2.5 text-xs font-mono ${
                        isLight ? 'bg-white text-neutral-900 border-slate-300' : 'bg-neutral-900 text-white border-white/15'
                      }`}
                    >
                      <option value="45mm">45mm ICC Regulation Square</option>
                      <option value="40mm">40mm Anti-Ball Pocketing Weave</option>
                    </select>
                  </div>

                  <div>
                    <span className={`text-[11px] font-semibold block mb-1 ${isLight ? 'text-neutral-700' : 'text-neutral-300'}`}>Enclosed Roof Net:</span>
                    <button
                      onClick={() => setIncludeRoof(!includeRoof)}
                      className={`w-full p-2.5 rounded-xl border text-xs font-bold transition-all ${
                        includeRoof
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : isLight
                            ? 'bg-white border-slate-200 text-neutral-600'
                            : 'bg-neutral-900 border-white/10 text-neutral-400'
                      }`}
                    >
                      {includeRoof ? '✓ Enclosed Roof Netting Active' : '✕ Open Top Tunnel'}
                    </button>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => setIncludeBaffle(!includeBaffle)}
                    className={`w-full p-3 rounded-xl border text-left text-xs transition-all flex items-center justify-between ${
                      includeBaffle
                        ? 'bg-red-50 border-red-300 text-red-950 font-bold'
                        : isLight
                          ? 'bg-white border-slate-200 text-neutral-600'
                          : 'bg-neutral-900 border-white/10 text-neutral-400'
                    }`}
                  >
                    <div>
                      <div className="font-bold">Heavy-Duty Strike Baffle Backsheet (+45)</div>
                      <div className={`text-[10px] ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>Extra reinforcement drop sheet directly behind the batter</div>
                    </div>
                    {includeBaffle && <CheckCircle2 className="w-5 h-5 text-red-600" />}
                  </button>
                </div>
              </div>
            )}

            {/* Hockey Specific */}
            {configuratorType === 'hockey' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className={`text-[11px] font-semibold block mb-1 ${isLight ? 'text-neutral-700' : 'text-neutral-300'}`}>Mesh Hole Aperture:</span>
                  <select
                    value={hockeyMesh}
                    onChange={(e) => setHockeyMesh(e.target.value)}
                    className={`w-full border rounded-xl p-2.5 text-xs font-mono ${
                      isLight ? 'bg-white text-neutral-900 border-slate-300' : 'bg-neutral-900 text-white border-white/15'
                    }`}
                  >
                    <option value="40mm">40mm Anti-Puck Dense Square</option>
                    <option value="45mm">45mm Standard Tournament</option>
                  </select>
                </div>

                <div>
                  <span className={`text-[11px] font-semibold block mb-1 ${isLight ? 'text-neutral-700' : 'text-neutral-300'}`}>Reinforced PVC Wear Guard:</span>
                  <button
                    onClick={() => setIncludeWearSkirt(!includeWearSkirt)}
                    className={`w-full p-2.5 rounded-xl border text-xs font-bold transition-all ${
                      includeWearSkirt
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : isLight
                          ? 'bg-white border-slate-200 text-neutral-600'
                          : 'bg-neutral-900 border-white/10 text-neutral-400'
                    }`}
                  >
                    {includeWearSkirt ? '✓ 450mm Backboard Skirt Included' : '✕ Standard Netting Only'}
                  </button>
                </div>
              </div>
            )}

            {/* Color Selection */}
            <div className={`pt-2 border-t ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
              <span className={`text-[11px] font-semibold block mb-2 ${isLight ? 'text-neutral-700' : 'text-neutral-300'}`}>Colorways:</span>
              <div className="flex flex-wrap gap-2">
                {cfg.colors?.map(col => (
                  <button
                    key={col}
                    onClick={() => setSelectedColor(col)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                      selectedColor === col
                        ? 'bg-neutral-950 text-white border-neutral-950 font-bold'
                        : isLight
                          ? 'bg-white text-neutral-700 border-slate-200 hover:border-slate-400'
                          : 'bg-neutral-900 text-neutral-400 border-white/10 hover:text-white'
                    }`}
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* 4. Raw Material Polymers */}
          <div className={`p-5 rounded-2xl border ${
            isLight ? 'bg-slate-50 border-slate-200' : 'bg-neutral-950/60 border-white/10'
          }`}>
            <label className={`block text-xs font-bold uppercase tracking-wider mb-3 ${
              isLight ? 'text-neutral-900' : 'text-neutral-200'
            }`}>
              4. Raw Material Polymer
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {cfg.materials?.map(matKey => {
                const mat = RAW_MATERIALS[matKey] || RAW_MATERIALS.hdpe;
                const isSelected = selectedMaterial === matKey;
                return (
                  <button
                    key={matKey}
                    onClick={() => setSelectedMaterial(matKey)}
                    className={`p-3.5 rounded-xl border text-left flex flex-col justify-between transition-all ${
                      isSelected
                        ? 'bg-red-600 text-white border-red-600 shadow-md'
                        : isLight
                          ? 'bg-white border-slate-200 text-neutral-700 hover:border-slate-400'
                          : 'bg-neutral-900 border-white/10 text-neutral-400 hover:text-white hover:border-white/20'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold mb-0.5">{mat.name}</div>
                      <div className={`text-[10px] font-mono font-semibold ${isSelected ? 'text-red-100' : 'text-red-600'}`}>{mat.badge}</div>
                    </div>
                    <div className={`mt-2 text-[10px] border-t pt-1.5 flex items-center justify-between font-mono ${
                      isSelected ? 'border-white/20 text-white/90' : isLight ? 'border-slate-200 text-neutral-500' : 'border-white/10 text-neutral-400'
                    }`}>
                      <span>UV Rating: {mat.uvRating.split(' ')[0]}</span>
                      <span className={isSelected ? 'text-emerald-200' : 'text-emerald-700'}>{mat.durabilityRating}</span>
                    </div>
                  </button>
                );
              })}
            </div>
            <p className={`text-xs mt-3 italic p-3 rounded-lg border ${
              isLight ? 'bg-white border-slate-200 text-neutral-600' : 'bg-white/5 border-white/5 text-neutral-400'
            }`}>
              ℹ️ {materialObj.desc}
            </p>
          </div>

        </div>

        {/* Right Column: Live Spec & Quotation Card (5 cols) */}
        <div className="lg:col-span-5 sticky top-24 space-y-6">
          <div className={`p-6 sm:p-8 rounded-3xl relative shadow-xl transition-all ${
            isLight
              ? 'bg-slate-50 border border-slate-200 text-neutral-900 shadow-slate-900/5'
              : 'bg-neutral-950 border border-red-500/40 text-white shadow-2xl'
          }`}>
            
            <div className={`flex items-center justify-between pb-4 mb-6 border-b ${
              isLight ? 'border-slate-200' : 'border-white/10'
            }`}>
              <div>
                <h4 className={`text-lg font-black uppercase font-heading ${
                  isLight ? 'text-neutral-950' : 'text-white'
                }`}>Live Spec Summary</h4>
                <p className={`text-[11px] font-mono ${
                  isLight ? 'text-neutral-500' : 'text-neutral-400'
                }`}>Sialkot Export Precision Build</p>
              </div>
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center border ${
                isLight ? 'bg-red-100 border-red-300 text-red-700' : 'bg-red-600/20 border-red-500/40 text-red-500'
              }`}>
                <Zap className="w-4 h-4" />
              </div>
            </div>

            {/* Spec Metrics List */}
            <div className="space-y-3.5 text-xs">
              
              <div className={`flex justify-between items-center p-3 rounded-xl border ${
                isLight ? 'bg-white border-slate-200 shadow-xs' : 'bg-white/5 border-transparent'
              }`}>
                <span className={isLight ? 'text-neutral-600' : 'text-neutral-400'}>Target Application</span>
                <span className={`font-bold text-right ${isLight ? 'text-neutral-950' : 'text-white'}`}>{product.name}</span>
              </div>

              <div className={`flex justify-between items-center p-3 rounded-xl border ${
                isLight ? 'bg-white border-slate-200 shadow-xs' : 'bg-white/5 border-transparent'
              }`}>
                <span className={isLight ? 'text-neutral-600' : 'text-neutral-400'}>Selected Twine & Weave</span>
                <span className={`font-bold font-mono ${isLight ? 'text-neutral-950' : 'text-white'}`}>{selectedTwine.gauge}mm • {selectedColor}</span>
              </div>

              <div className={`flex justify-between items-center p-3 rounded-xl border ${
                isLight ? 'bg-white border-slate-200 shadow-xs' : 'bg-white/5 border-transparent'
              }`}>
                <span className={isLight ? 'text-neutral-600' : 'text-neutral-400'}>Configured Sizing</span>
                <span className="font-bold text-red-600 font-mono text-right">{calculations.dimensionsDesc}</span>
              </div>

              <div className={`flex justify-between items-center p-3 rounded-xl border ${
                isLight ? 'bg-white border-slate-200 shadow-xs' : 'bg-white/5 border-transparent'
              }`}>
                <span className={isLight ? 'text-neutral-600' : 'text-neutral-400'}>Strand Tensile Break Load</span>
                <span className="font-black text-red-600 font-mono text-sm">{calculations.tensileKgf} kgf / strand</span>
              </div>

              <div className={`flex justify-between items-center p-3 rounded-xl border ${
                isLight ? 'bg-white border-slate-200 shadow-xs' : 'bg-white/5 border-transparent'
              }`}>
                <span className={isLight ? 'text-neutral-600' : 'text-neutral-400'}>Estimated Total Net Weight</span>
                <span className={`font-bold font-mono ${isLight ? 'text-neutral-950' : 'text-white'}`}>~{calculations.totalWeight} kg</span>
              </div>

              <div className={`flex justify-between items-center p-3 rounded-xl border ${
                isLight ? 'bg-white border-slate-200 shadow-xs' : 'bg-white/5 border-transparent'
              }`}>
                <span className={isLight ? 'text-neutral-600' : 'text-neutral-400'}>Guaranteed Outdoor Lifespan</span>
                <span className="font-bold text-emerald-700 font-mono">{materialObj.durabilityRating}</span>
              </div>

              {/* Pricing Estimate */}
              <div className={`pt-4 border-t ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-xs ${isLight ? 'text-neutral-600' : 'text-neutral-400'}`}>Estimated Factory Pricing</span>
                  <span className={`text-[10px] font-mono ${isLight ? 'text-neutral-500' : 'text-neutral-500'}`}>CIF / FOB Sialkot</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <div className={`text-3xl font-black font-heading ${
                    isLight ? 'text-neutral-950' : 'text-white'
                  }`}>
                    ${calculations.estimatedPrice}
                  </div>
                  <div className={`text-[11px] font-mono ${isLight ? 'text-neutral-600' : 'text-neutral-400'}`}>
                    {calculations.unitLabel}
                  </div>
                </div>
                <div className={`text-[10px] mt-1 ${isLight ? 'text-neutral-500' : 'text-neutral-500'}`}>
                  * Bulk container discounts automatically applied for volume orders
                </div>
              </div>

            </div>

            {/* Direct Action */}
            <button
              onClick={handleRequestQuote}
              className="w-full mt-6 py-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-lg shadow-red-950/30 transition-all hover:scale-[1.02]"
            >
              <span>Request B2B Quote with these Specs</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className={`flex items-center justify-center gap-2 text-[10px] mt-3 font-mono ${
              isLight ? 'text-neutral-600' : 'text-neutral-400'
            }`}>
              <Shield className={`w-3.5 h-3.5 ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`} />
              <span>Includes 7-10 Year Sialkot Factory Guarantee</span>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};

export default ProductConfigurator;
