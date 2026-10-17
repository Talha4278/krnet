import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';
import { Eye, PlusCircle, Award, ArrowRight, Sliders, Box, FileText } from 'lucide-react';

const ProductCatalog = ({ onNavigateToProduct, onOpenQuoteWithProduct }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProduct, setActiveModalProduct] = useState(null);

  const categories = ['All', 'Football', 'Cricket', 'Hockey', 'Padel', 'Golf', 'Safety', 'Volleyball', 'Barrier Nets'];

  const filteredProducts = selectedCategory === 'All'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === selectedCategory);

  const productsWith3D = [
    'football-pro-5mm',
    'cricket-cage-hdpe',
    'hockey-impact-pro',
    'padel-court-pro-net',
    'golf-baffle-impact-cage',
    'safety-industrial-fall-arrest'
  ];

  return (
    <section id="catalog" className="relative w-full py-24 bg-slate-50 text-neutral-900 border-y border-slate-200">
      <div className="container mx-auto px-6 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 border border-red-300 text-red-700 text-xs font-bold uppercase tracking-widest mb-3">
              <Award className="w-3.5 h-3.5" />
              <span>Sialkot Export Catalog</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-neutral-950 uppercase tracking-tight font-heading">
              Professional <span className="text-red-600">Product Range</span>
            </h2>
            <p className="text-neutral-600 text-xs sm:text-sm mt-2 max-w-xl font-light">
              Explore dedicated product pages for detailed technical blueprints, lab certifications, and interactive 3D goal configurators.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-red-600 text-white shadow-md'
                    : 'text-neutral-600 hover:text-neutral-950 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => {
            const has3DConfig = productsWith3D.includes(product.id);
            return (
              <div
                key={product.id}
                className="group relative bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-md transition-all duration-500 hover:-translate-y-2 hover:border-red-500/60 hover:shadow-2xl flex flex-col justify-between"
              >
                <div>
                  {/* Product Image Header (Clicking opens product page) */}
                  <div 
                    onClick={() => onNavigateToProduct(product.id)}
                    className="relative h-64 w-full overflow-hidden bg-slate-900 cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/20 to-transparent z-10" />

                    {/* Badges */}
                    <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
                      <span className="px-3 py-1 rounded-full bg-red-600 text-white text-[10px] font-black uppercase tracking-wider font-mono shadow-md">
                        {product.twineThickness} CORD
                      </span>
                      <span className="px-3 py-1 rounded-full bg-neutral-950/80 backdrop-blur-md text-neutral-200 border border-white/20 text-[10px] font-semibold">
                        {product.category}
                      </span>
                    </div>

                    {has3DConfig ? (
                      <div className="absolute top-4 right-4 z-20 px-2.5 py-1 rounded-full bg-emerald-500 text-neutral-950 text-[10px] font-extrabold uppercase tracking-widest shadow-lg flex items-center gap-1">
                        <Box className="w-3 h-3" />
                        <span>3D MODEL & CONFIGURATOR</span>
                      </div>
                    ) : (
                      <div className="absolute top-4 right-4 z-20 px-2.5 py-1 rounded-full bg-slate-800 text-slate-200 border border-white/20 text-[10px] font-bold uppercase tracking-widest">
                        CATALOG SPEC
                      </div>
                    )}

                    {/* Hover prompt overlay */}
                    <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-neutral-950/60 backdrop-blur-xs">
                      <span className="px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg flex items-center gap-1.5">
                        <span>{has3DConfig ? 'Open 3D Model & Configurator' : 'View Specs & Product Page'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 relative z-20 space-y-4">
                    <div>
                      <h3 
                        onClick={() => onNavigateToProduct(product.id)}
                        className="text-xl font-bold text-neutral-950 font-heading group-hover:text-red-600 transition-colors cursor-pointer"
                      >
                        {product.name}
                      </h3>
                      <p className="text-[11px] text-red-600 font-mono mt-0.5 font-semibold">
                        {product.tagline || product.specs.meshSize}
                      </p>
                    </div>

                    <p className="text-xs text-neutral-600 leading-relaxed line-clamp-2 font-light">
                      {product.description}
                    </p>

                    {/* Key Tech Specs Grid */}
                    <div className="grid grid-cols-2 gap-2 text-[11px] font-mono pt-2 border-t border-slate-100">
                      <div className="bg-slate-100 p-2 rounded-xl border border-slate-200">
                        <span className="text-neutral-500 block text-[9px]">TENSILE LOAD</span>
                        <span className="text-red-700 font-bold">{product.tensileStrength.split(' ')[0]} {product.tensileStrength.split(' ')[1]}</span>
                      </div>
                      <div className="bg-slate-100 p-2 rounded-xl border border-slate-200">
                        <span className="text-neutral-500 block text-[9px]">UV LIFESPAN</span>
                        <span className="text-emerald-700 font-bold">{product.lifespan.split(' ')[0]}</span>
                      </div>
                    </div>

                    {/* Feature Teaser Badge */}
                    {has3DConfig ? (
                      <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[10px] text-emerald-900 flex items-center gap-2">
                        <Sliders className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Interactive 3D Goal Inspector & Custom Sizing Engine</span>
                      </div>
                    ) : (
                      <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 text-[10px] text-neutral-700 flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                        <span>Lab Blueprint Specs & Direct Sialkot Factory Quotation</span>
                      </div>
                    )}

                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="p-6 pt-0 relative z-20 flex items-center gap-2.5">
                  <button
                    onClick={() => onNavigateToProduct(product.id)}
                    className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm ${
                      has3DConfig
                        ? 'bg-red-600 hover:bg-red-700 text-white shadow-red-950/20'
                        : 'bg-neutral-900 hover:bg-neutral-800 text-white'
                    }`}
                  >
                    {has3DConfig ? <Box className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{has3DConfig ? 'Configure 3D & Specs' : 'View Product Page'}</span>
                  </button>

                  <button
                    onClick={() => setActiveModalProduct(product)}
                    className="py-3 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-neutral-700 font-bold text-xs flex items-center justify-center border border-slate-200 transition-all"
                    title="Quick Technical Specs"
                  >
                    <Eye className="w-4 h-4 text-neutral-600" />
                  </button>

                  <button
                    onClick={() => onOpenQuoteWithProduct(product)}
                    className="py-3 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-neutral-800 font-bold text-xs flex items-center justify-center border border-slate-200 transition-all"
                    title="Direct B2B Quote"
                  >
                    <PlusCircle className="w-4 h-4" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Detailed Technical Specs Modal */}
      {activeModalProduct && (
        <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-neutral-950 text-white p-6 sm:p-8 rounded-3xl max-w-xl w-full border border-red-500/40 relative shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setActiveModalProduct(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-sm font-bold"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-red-600 text-white text-xs font-mono font-bold">
                {activeModalProduct.twineThickness}
              </span>
              <h3 className="text-2xl font-bold text-white font-heading">{activeModalProduct.name}</h3>
            </div>

            <p className="text-xs text-neutral-300 mb-6 leading-relaxed font-light">
              {activeModalProduct.description}
            </p>

            <div className="space-y-3 text-xs mb-6">
              <h4 className="font-bold text-red-400 uppercase tracking-wider text-[11px] border-b border-white/10 pb-1">
                Technical Blueprint Specs
              </h4>
              <div className="grid grid-cols-2 gap-3 font-mono">
                <div className="bg-white/5 p-3 rounded-lg">
                  <span className="text-neutral-400 block text-[10px]">Mesh Aperture</span>
                  <span className="text-white font-bold">{activeModalProduct.specs.meshSize}</span>
                </div>
                <div className="bg-white/5 p-3 rounded-lg">
                  <span className="text-neutral-400 block text-[10px]">Knot Weave</span>
                  <span className="text-white font-bold">{activeModalProduct.specs.knotType}</span>
                </div>
                <div className="bg-white/5 p-3 rounded-lg">
                  <span className="text-neutral-400 block text-[10px]">Material Base</span>
                  <span className="text-white font-bold">{activeModalProduct.material}</span>
                </div>
                <div className="bg-white/5 p-3 rounded-lg">
                  <span className="text-neutral-400 block text-[10px]">Tensile Strength</span>
                  <span className="text-red-400 font-bold">{activeModalProduct.tensileStrength}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  const pid = activeModalProduct.id;
                  setActiveModalProduct(null);
                  onNavigateToProduct(pid);
                }}
                className="flex-1 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Go to Dedicated Product Page</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};

export default ProductCatalog;
