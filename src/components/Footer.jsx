import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';
import { PRODUCTS } from '../data/products';

const Footer = ({ onOpenQuote, onNavigateProduct, onNavigateHome, onNavigateConfigurator }) => {
  return (
    <footer className="bg-neutral-950 text-neutral-400 pt-16 pb-12 border-t border-white/10 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand Col (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white p-1 flex items-center justify-center shadow-lg shadow-black/40 overflow-hidden shrink-0 border border-white/20">
                <img 
                  src="/krnet%20logo.jpeg" 
                  alt="KR Net Makers Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-2xl font-black tracking-tight text-white font-heading">
                KR NET <span className="text-red-500">MAKERS</span>
              </span>
            </div>

            <p className="text-xs text-neutral-400 font-light leading-relaxed max-w-sm">
              Khalil-Ur-Rehman Sports is Sialkot's premier manufacturer of high-tensile sports netting, goal mesh, and perimeter barrier systems for international stadiums & academies worldwide.
            </p>

            <div className="pt-2 text-xs font-mono space-y-2 text-neutral-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-red-500 shrink-0" />
                <span>Small Industrial Estate, Sialkot 51310, Pakistan</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-red-500 shrink-0" />
                <span>export@krnetmakers.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                <span>+92 (52) 426-8800 / +92 300 861 4420</span>
              </div>
            </div>
          </div>

          {/* Nav Links: Dedicated Product Pages */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-heading">
              Dedicated Product Pages
            </h4>
            <ul className="text-xs space-y-2">
              {PRODUCTS.map(p => (
                <li key={p.id}>
                  <button 
                    onClick={() => onNavigateProduct && onNavigateProduct(p.id)}
                    className="hover:text-red-400 transition-colors text-left font-light"
                  >
                    {p.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Sport Configurators */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-heading">
              Sport Configurators
            </h4>
            <ul className="text-xs space-y-2">
              <li>
                <button 
                  onClick={() => onNavigateConfigurator && onNavigateConfigurator()}
                  className="hover:text-red-400 transition-colors text-left font-bold text-red-400 flex items-center gap-1 cursor-pointer"
                >
                  ⚡ Net Spec Configurator (CAD)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateProduct && onNavigateProduct('football-pro-5mm')}
                  className="hover:text-red-400 transition-colors text-left cursor-pointer"
                >
                  ⚽ Football Goal Configurator
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateProduct && onNavigateProduct('cricket-cage-hdpe')}
                  className="hover:text-red-400 transition-colors text-left cursor-pointer"
                >
                  🏏 Cricket Cage Configurator
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateProduct && onNavigateProduct('hockey-impact-pro')}
                  className="hover:text-red-400 transition-colors text-left cursor-pointer"
                >
                  🏑 Field Hockey Configurator
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateProduct && onNavigateProduct('volleyball-champ-net')}
                  className="hover:text-red-400 transition-colors text-left cursor-pointer"
                >
                  🏐 Volleyball Net Configurator
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateProduct && onNavigateProduct('barrier-stadium-containment')}
                  className="hover:text-red-400 transition-colors text-left cursor-pointer"
                >
                  🛡️ Barrier Net Configurator
                </button>
              </li>
              <li className="pt-2">
                <button onClick={() => onOpenQuote()} className="text-red-400 font-bold hover:text-red-300 text-left font-mono cursor-pointer">
                  + Request B2B Quotation
                </button>
              </li>
            </ul>
          </div>

          {/* Compliance & Quality */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-heading">
              Quality Compliance
            </h4>
            <div className="space-y-2 text-[11px] font-mono">
              <div className="p-2 rounded bg-white/5 border border-white/5 text-neutral-300">
                ✓ ISO 9001:2015 Quality Mgmt
              </div>
              <div className="p-2 rounded bg-white/5 border border-white/5 text-neutral-300">
                ✓ FIFA Goal Dimension Rated
              </div>
              <div className="p-2 rounded bg-white/5 border border-white/5 text-neutral-300">
                ✓ ICC Cricket Net Approved
              </div>
              <div className="p-2 rounded bg-white/5 border border-white/5 text-neutral-300">
                ✓ FIH Field Hockey Certified
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 font-mono gap-4">
          <div>
            © 2026 KR Net Makers (Khalil-Ur-Rehman Sports). All rights reserved. Sialkot, Pakistan.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-neutral-300">Privacy Policy</a>
            <a href="#" className="hover:text-neutral-300">Terms of Export</a>
            <a href="#" className="hover:text-neutral-300">Sialkot Chamber Registry</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
