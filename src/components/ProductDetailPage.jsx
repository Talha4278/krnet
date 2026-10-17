import React, { useState, useEffect } from 'react';
import ProductConfigurator from './ProductConfigurator';
import Model3DShowcase from './Model3DShowcase';
import { 
  ArrowLeft, ArrowRight, Award, Check, Package, 
  Truck, Globe, Sliders, FileText, ChevronRight, Layers, Flame, Box, ShieldCheck
} from 'lucide-react';

const ProductDetailPage = ({ 
  product, 
  allProducts, 
  onBackToCatalog, 
  onNavigateProduct, 
  onOpenQuoteWithSpec 
}) => {
  const [selectedImage, setSelectedImage] = useState(product.image);

  // Scroll to top on product change
  useEffect(() => {
    setSelectedImage(product.image);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.id, product.image]);

  const relatedProducts = allProducts.filter(p => p.id !== product.id);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const has3DModel = ['football', 'cricket', 'hockey', 'padel', 'golf', 'safety'].includes(product.configuratorType);

  return (
    <div className="min-h-screen bg-neutral-950 text-white pt-20">
      
      {/* 1. Breadcrumbs & Top Navigation Bar */}
      <div className="w-full border-b border-white/10 bg-neutral-900/90 backdrop-blur-md sticky top-16 z-30 py-3 text-white">
        <div className="container mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
          
          {/* Back button & Breadcrumb path */}
          <div className="flex items-center gap-3 text-xs">
            <button
              onClick={onBackToCatalog}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white border border-white/10 transition-all font-semibold"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Catalog</span>
            </button>

            <span className="text-neutral-600 hidden sm:inline">/</span>

            <div className="hidden sm:flex items-center gap-1.5 text-neutral-400 font-mono">
              <span className="cursor-pointer hover:text-white" onClick={onBackToCatalog}>Products</span>
              <ChevronRight className="w-3 h-3 text-neutral-600" />
              <span className="text-red-400 font-bold">{product.category}</span>
              <ChevronRight className="w-3 h-3 text-neutral-600" />
              <span className="text-white truncate max-w-[200px]">{product.name}</span>
            </div>
          </div>

          {/* Quick Sport Switcher Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto py-1 max-w-full">
            <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono hidden md:inline mr-1">
              Switch Product:
            </span>
            {allProducts.map(p => (
              <button
                key={p.id}
                onClick={() => onNavigateProduct(p.id)}
                className={`px-3 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all ${
                  p.id === product.id
                    ? 'bg-red-600 text-white shadow-md shadow-red-950/50'
                    : 'bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {p.category}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* FULL-WIDTH ALTERNATING SECTIONS */}

      {/* SECTION 1 [DARK]: Product Hero Showcase & Gallery */}
      <section className="w-full bg-neutral-950 py-16 text-white border-b border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Column: Visual Gallery (6 cols) */}
            <div className="lg:col-span-6 space-y-4">
              
              {/* Main Active Image Box */}
              <div className="relative h-[380px] sm:h-[480px] rounded-3xl overflow-hidden glass-panel border-white/10 shadow-2xl bg-neutral-900 group">
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-neutral-950/20 pointer-events-none" />

                {/* Badges on Image */}
                <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-red-600 text-white text-xs font-black uppercase tracking-wider font-mono shadow-lg">
                    {product.twineThickness} CORD
                  </span>
                  <span className="px-3 py-1 rounded-full bg-neutral-900/90 backdrop-blur-md text-neutral-200 border border-white/15 text-xs font-semibold">
                    {product.category}
                  </span>
                </div>

                {has3DModel ? (
                  <div className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full bg-emerald-500 text-neutral-950 text-xs font-extrabold uppercase tracking-widest shadow-lg flex items-center gap-1">
                    <Box className="w-3.5 h-3.5" />
                    <span>3D MODEL & CONFIGURATOR</span>
                  </div>
                ) : (
                  <div className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full bg-slate-800 text-slate-200 border border-white/20 text-xs font-bold uppercase tracking-widest shadow-lg">
                    CATALOG SPEC SHEET
                  </div>
                )}

                {/* Bottom quick spec strip overlay */}
                <div className="absolute bottom-4 left-4 right-4 z-20 p-3 rounded-2xl bg-neutral-950/85 backdrop-blur-md border border-white/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-neutral-400">Tensile: <strong className="text-red-400">{product.tensileStrength}</strong></span>
                  <span className="text-neutral-400">UV Endurance: <strong className="text-emerald-400">{product.lifespan}</strong></span>
                </div>
              </div>

              {/* Thumbnails Gallery */}
              {product.gallery && product.gallery.length > 1 && (
                <div className="flex items-center gap-3">
                  {product.gallery.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                        selectedImage === img
                          ? 'border-red-500 scale-105 shadow-lg shadow-red-950/50'
                          : 'border-white/10 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`${product.name} thumb ${idx}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

            </div>

            {/* Right Column: Title, Key Specs, Features & CTAs (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider mb-3">
                  <Award className="w-3.5 h-3.5" />
                  <span>Sialkot Precision Manufacturing Heritage</span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white font-heading leading-tight mb-2">
                  {product.name}
                </h1>
                <p className="text-red-400 font-mono text-sm font-semibold">
                  {product.tagline || product.specs.meshSize}
                </p>
              </div>

              <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed">
                {product.description}
              </p>

              {/* Key Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-2xl bg-neutral-900/80 border border-white/10">
                  <span className="text-[10px] text-neutral-400 uppercase font-mono block">Twine Gauge</span>
                  <span className="text-lg font-black font-heading text-white">{product.twineThickness}</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-neutral-900/80 border border-white/10">
                  <span className="text-[10px] text-neutral-400 uppercase font-mono block">Tensile Strength</span>
                  <span className="text-lg font-black font-heading text-red-400">{product.tensileStrength.split(' ')[0]} {product.tensileStrength.split(' ')[1]}</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-neutral-900/80 border border-white/10">
                  <span className="text-[10px] text-neutral-400 uppercase font-mono block">UV Lifespan</span>
                  <span className="text-lg font-black font-heading text-emerald-400">{product.lifespan.split(' ')[0]}</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-neutral-900/80 border border-white/10">
                  <span className="text-[10px] text-neutral-400 uppercase font-mono block">Mesh Weave</span>
                  <span className="text-xs font-bold font-mono text-white mt-1 block truncate">{product.meshType}</span>
                </div>
              </div>

              {/* Key Features Bullet List */}
              {product.features && (
                <div className="space-y-2.5 pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-200">
                    Engineering Highlights & Tournament Compliance
                  </h4>
                  <div className="space-y-2">
                    {product.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-neutral-300">
                        <div className="w-4 h-4 rounded-full bg-red-600/20 text-red-500 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3" />
                        </div>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick CTAs */}
              <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
                {has3DModel ? (
                  <button
                    onClick={() => scrollToSection('product-configurator-section')}
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-xl shadow-red-950/60 transition-all hover:scale-105"
                  >
                    <Sliders className="w-4 h-4" />
                    <span>Launch Sport Configurator</span>
                  </button>
                ) : (
                  <button
                    onClick={() => onOpenQuoteWithSpec({
                      sport: product.name,
                      material: product.material,
                      thickness: product.twineThickness,
                      meshSize: product.specs.meshSize,
                      dimensions: product.specs.dimensions,
                      tensileKgf: product.tensileStrength,
                      notes: `Direct Factory Request for ${product.name}`
                    })}
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-xl shadow-red-950/60 transition-all hover:scale-105"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Request Custom B2B Quotation</span>
                  </button>
                )}

                <button
                  onClick={() => scrollToSection('blueprint-specs-section')}
                  className="w-full sm:w-auto px-6 py-4 rounded-xl glass-panel hover:bg-white/10 text-white font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 border border-white/20 transition-all"
                >
                  <Layers className="w-4 h-4 text-red-400" />
                  <span>Technical Blueprint</span>
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* IF 3D Model AVAILABLE -> SECTION 2 [BRIGHT WHITE]: DEDICATED SPORT CONFIGURATOR */}
      {has3DModel && (
        <section id="product-configurator-section" className="w-full bg-slate-100 py-16 text-neutral-900 border-b border-slate-200">
          <div className="container mx-auto px-6">
            <ProductConfigurator
              product={product}
              onOpenQuoteWithSpec={onOpenQuoteWithSpec}
              theme="light"
            />
          </div>
        </section>
      )}

      {/* IF 3D Model AVAILABLE -> SECTION 3 [DARK]: DEDICATED 3D MODEL INSPECTION */}
      {has3DModel && (
        <section id="product-3d-section" className="w-full bg-neutral-950 py-16 text-white border-b border-white/10">
          <div className="container mx-auto px-6 space-y-8">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-500/30 text-red-500 text-xs font-bold uppercase tracking-widest mb-3">
                <Box className="w-3.5 h-3.5" />
                <span>Dedicated 3D Structural Blueprint</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-white font-heading">
                3D Frame Inspection • <span className="text-red-500">{product.name}</span>
              </h2>
              <p className="text-neutral-400 text-sm font-light mt-2">
                Orbit 360 degrees to inspect corner joints, frame posts, and wireframe netting for this specific goal.
              </p>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-2xl border border-neutral-800">
              <Model3DShowcase
                initialGoalType={product.configuratorType}
                singleModelOnly={true}
                hideHeader={true}
              />
            </div>
          </div>
        </section>
      )}

      {/* SECTION 4 (or 2 if no 3D) [BRIGHT WHITE]: LAB BLUEPRINT & TECHNICAL MATRIX */}
      <section id="blueprint-specs-section" className="w-full bg-white py-16 text-neutral-900 border-b border-slate-200">
        <div className="container mx-auto px-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-2">
            <div>
              <div className="inline-flex items-center gap-2 text-red-700 text-xs font-bold uppercase tracking-widest font-mono">
                <Layers className="w-3.5 h-3.5" />
                <span>Lab Certified Specification Sheet</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold uppercase font-heading text-neutral-950">
                Technical Blueprint & Performance Matrix
              </h3>
            </div>
            <span className="text-xs font-mono text-neutral-600">
              ISO 9001:2015 & Sialkot QC Verified
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-neutral-600">Mesh Aperture Size</span>
              <span className="font-bold text-neutral-950 text-right">{product.specs.meshSize}</span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-neutral-600">Knot Construction Type</span>
              <span className="font-bold text-neutral-950 text-right">{product.specs.knotType}</span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-neutral-600">Raw Material Polymer</span>
              <span className="font-bold text-neutral-950 text-right">{product.material}</span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-neutral-600">Strand Tensile Break Load</span>
              <span className="font-bold text-red-600 text-right">{product.specs.knotBreakingStrength || product.tensileStrength}</span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-neutral-600">UV Degradation Rating</span>
              <span className="font-bold text-emerald-700 text-right">{product.specs.uvRating || '500+ kLy UV Stabilized'}</span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-neutral-600">Operational Temperature</span>
              <span className="font-bold text-neutral-950 text-right">{product.specs.temperatureRange || '-35°C to +75°C'}</span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-neutral-600">Cord Core Plies</span>
              <span className="font-bold text-neutral-950 text-right">{product.specs.cordConstruction || 'High Tensile Multi-Strand'}</span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-neutral-600">Border Edge Finishing</span>
              <span className="font-bold text-neutral-950 text-right">{product.specs.borderRope || 'Machine-Overlocked Heavy Selvage'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 (or 3 if no 3D) [DARK]: SIALKOT PRECISION MANUFACTURING PROCESS */}
      <section className="w-full bg-neutral-950 py-16 text-white border-b border-white/10">
        <div className="container mx-auto px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-500/30 text-red-500 text-xs font-bold uppercase tracking-widest mb-3">
              <Flame className="w-3.5 h-3.5" />
              <span>Direct Sialkot Factory Production</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-extrabold uppercase font-heading text-white">
              Precision Manufacturing Process
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 mt-2 font-light">
              Every net is crafted at the Khalil-Ur-Rehman Sports manufacturing complex in Sialkot, Pakistan with 40+ years of export heritage.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-neutral-900 border border-white/10 space-y-3">
              <div className="w-8 h-8 rounded-xl bg-red-600/20 text-red-500 font-mono font-bold flex items-center justify-center text-sm border border-red-500/40">
                01
              </div>
              <h4 className="font-bold text-white text-sm font-heading">Virgin Polymer Compounding</h4>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">
                High-density polymers are compounded with high-grade carbon black UV masterbatch inhibitors for extreme weather resilience.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-900 border border-white/10 space-y-3">
              <div className="w-8 h-8 rounded-xl bg-red-600/20 text-red-500 font-mono font-bold flex items-center justify-center text-sm border border-red-500/40">
                02
              </div>
              <h4 className="font-bold text-white text-sm font-heading">Multi-Ply Core Braiding</h4>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">
                Spun into 24-ply, 36-ply, or 48-ply braided cores on automated European braiding spindles to ensure zero internal voids.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-900 border border-white/10 space-y-3">
              <div className="w-8 h-8 rounded-xl bg-red-600/20 text-red-500 font-mono font-bold flex items-center justify-center text-sm border border-red-500/40">
                03
              </div>
              <h4 className="font-bold text-white text-sm font-heading">Double-Knot & Hex Weaving</h4>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">
                Woven on high-precision looms with double-knot reinforcement and hand-finished selvage corners by master netmakers.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-900 border border-white/10 space-y-3">
              <div className="w-8 h-8 rounded-xl bg-red-600/20 text-red-500 font-mono font-bold flex items-center justify-center text-sm border border-red-500/40">
                04
              </div>
              <h4 className="font-bold text-white text-sm font-heading">Thermal Tension Setting</h4>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">
                Nets undergo steam heat-setting under continuous longitudinal tension to lock knots permanently and prevent any play sag.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 (or 4 if no 3D) [BRIGHT WHITE]: B2B PACKAGING & EXPORT LOGISTICS */}
      {product.b2bInfo && (
        <section className="w-full bg-slate-50 py-16 text-neutral-900 border-b border-slate-200">
          <div className="container mx-auto px-6 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-100 border border-red-300 flex items-center justify-center text-red-700">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold uppercase font-heading text-neutral-950">
                  B2B Export Logistics & Shipping Specifications
                </h3>
                <p className="text-xs text-neutral-600">Direct container load stuffing and air-cargo expedited dispatch</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-1">
                <span className="text-neutral-500 block text-[10px]">MINIMUM ORDER QUANTITY (MOQ)</span>
                <span className="font-bold text-neutral-950">{product.b2bInfo.moq}</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-1">
                <span className="text-neutral-500 block text-[10px]">PRODUCTION LEAD TIME</span>
                <span className="text-emerald-700 font-bold">{product.b2bInfo.leadTime}</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-1">
                <span className="text-neutral-500 block text-[10px]">PORT OF EXPORT DISPATCH</span>
                <span className="font-bold text-neutral-950">{product.b2bInfo.fobPort}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200 text-xs text-neutral-800 space-y-2 shadow-xs">
              <div className="flex items-start gap-2">
                <Package className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <span><strong>Packaging:</strong> {product.b2bInfo.cartonPackaging}</span>
              </div>
              <div className="flex items-start gap-2">
                <Globe className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span><strong>Container Pallet Loading:</strong> {product.b2bInfo.palletCapacity}</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 7 (or 5 if no 3D) [DARK]: EXPLORE OTHER SPORTS NETS */}
      <section className="w-full bg-neutral-950 py-16 text-white">
        <div className="container mx-auto px-6 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <h3 className="text-xl font-bold uppercase font-heading text-white">
                Explore Other Sports Netting Lines
              </h3>
              <p className="text-xs text-neutral-400">
                View dedicated product pages and lab specifications
              </p>
            </div>
            <button
              onClick={onBackToCatalog}
              className="text-xs font-bold hover:underline flex items-center gap-1 font-mono text-red-400"
            >
              <span>View Full Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(rel => {
              const relHas3D = ['football-pro-5mm', 'cricket-cage-hdpe', 'hockey-impact-pro'].includes(rel.id);
              return (
                <div
                  key={rel.id}
                  onClick={() => onNavigateProduct(rel.id)}
                  className="group cursor-pointer rounded-2xl overflow-hidden border glass-panel border-white/10 hover:border-red-500/50 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="relative h-44 overflow-hidden bg-neutral-900">
                    <img
                      src={rel.image}
                      alt={rel.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-neutral-950/80 backdrop-blur-md text-[10px] font-mono text-neutral-300 border border-white/10">
                      {rel.category}
                    </span>
                  </div>

                  <div className="p-4 space-y-2">
                    <h4 className="font-bold text-sm font-heading group-hover:text-red-400 transition-colors line-clamp-1 text-white">
                      {rel.name}
                    </h4>
                    <div className="text-[11px] font-mono flex items-center justify-between pt-2 border-t border-white/10 text-neutral-400">
                      <span>{rel.twineThickness} Cord</span>
                      <span className="text-red-400 font-bold flex items-center gap-1">
                        <span>{relHas3D ? '3D & Specs' : 'View Specs'}</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
};

export default ProductDetailPage;
