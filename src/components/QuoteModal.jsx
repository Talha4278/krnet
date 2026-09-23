import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Send, CheckCircle2, ShieldCheck, FileText, X } from 'lucide-react';

const QuoteModal = ({ isOpen, onClose, prefilledData }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    country: 'United States',
    sportApplication: 'Football Match Nets',
    cordThickness: '4.0mm',
    material: 'UV-Treated HDPE',
    quantitySqm: '250',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledData) {
      setFormData(prev => ({
        ...prev,
        sportApplication: prefilledData.sport || prefilledData.name || prev.sportApplication,
        cordThickness: prefilledData.thickness || prefilledData.twineThickness || prev.cordThickness,
        material: prefilledData.material || prev.material,
        notes: prefilledData.dimensions ? `Custom Spec: ${prefilledData.dimensions} | Tensile: ${prefilledData.tensileKgf || 'N/A'}` : prev.notes
      }));
    }
  }, [prefilledData]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    // Fire celebration confetti
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.log('Confetti effect triggered');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-neutral-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="glass-panel p-6 sm:p-8 rounded-3xl max-w-xl w-full border-red-500/40 relative shadow-2xl my-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-sm font-bold transition-all"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 rounded-xl bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-500">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold uppercase font-heading text-white">
                  Request B2B Net Quotation
                </h3>
                <p className="text-xs text-neutral-400">Direct Sialkot Factory Pricing & Shipping Quote</p>
              </div>
            </div>

            {prefilledData && (
              <div className="mt-3 mb-6 p-3 rounded-xl bg-red-600/10 border border-red-500/30 text-xs font-mono">
                <span className="text-red-400 font-bold block mb-1">ATTACHED SPECIFICATIONS:</span>
                <div className="text-neutral-300">
                  {formData.sportApplication} ({formData.cordThickness}) - {formData.material}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs mt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-neutral-300 font-semibold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Miller"
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    className="w-full bg-neutral-950 border border-white/15 rounded-xl p-3 text-white focus:outline-none focus:border-red-500"
                  />
                </div>
                <div>
                  <label className="block text-neutral-300 font-semibold mb-1">Business Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="john@stadiumsports.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-neutral-950 border border-white/15 rounded-xl p-3 text-white focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-neutral-300 font-semibold mb-1">Company / Facility Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Metro Sports Academy"
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                    className="w-full bg-neutral-950 border border-white/15 rounded-xl p-3 text-white focus:outline-none focus:border-red-500"
                  />
                </div>
                <div>
                  <label className="block text-neutral-300 font-semibold mb-1">Destination Country</label>
                  <select
                    value={formData.country}
                    onChange={(e) => setFormData({...formData, country: e.target.value})}
                    className="w-full bg-neutral-950 border border-white/15 rounded-xl p-3 text-white focus:outline-none focus:border-red-500"
                  >
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="United Arab Emirates">United Arab Emirates</option>
                    <option value="Australia">Australia</option>
                    <option value="Canada">Canada</option>
                    <option value="Germany">Germany</option>
                    <option value="Pakistan">Pakistan</option>
                    <option value="Other">Other Global Destination</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-neutral-300 font-semibold mb-1">Required Twine Gauge</label>
                  <select
                    value={formData.cordThickness}
                    onChange={(e) => setFormData({...formData, cordThickness: e.target.value})}
                    className="w-full bg-neutral-950 border border-white/15 rounded-xl p-3 text-white focus:outline-none focus:border-red-500 font-mono"
                  >
                    <option value="2.0mm">2.0mm Light Mesh</option>
                    <option value="3.0mm">3.0mm Academy Grade</option>
                    <option value="4.0mm">4.0mm Heavy Duty Match</option>
                    <option value="5.0mm">5.0mm Stadium Pro Match</option>
                    <option value="6.0mm">6.0mm Ultra Barrier Containment</option>
                  </select>
                </div>

                <div>
                  <label className="block text-neutral-300 font-semibold mb-1">Estimated Area (Square Meters)</label>
                  <input
                    type="number"
                    placeholder="e.g. 500"
                    value={formData.quantitySqm}
                    onChange={(e) => setFormData({...formData, quantitySqm: e.target.value})}
                    className="w-full bg-neutral-950 border border-white/15 rounded-xl p-3 text-white font-mono focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Project Details / Requirements</label>
                <textarea
                  rows="3"
                  placeholder="Specify custom goal dimensions, color requirements, or CIF shipping terms..."
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  className="w-full bg-neutral-950 border border-white/15 rounded-xl p-3 text-white focus:outline-none focus:border-red-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-xl shadow-red-950/60 transition-all hover:scale-[1.01]"
              >
                <Send className="w-4 h-4" />
                <span>Submit Official Quote Request</span>
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-neutral-400 pt-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Direct Sialkot Factory Response within 12 Hours</span>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-extrabold uppercase font-heading text-white">
              Quote Request Transmitted!
            </h3>
            <p className="text-xs text-neutral-300 max-w-sm mx-auto">
              Thank you, <span className="text-white font-bold">{formData.fullName}</span>. Our Sialkot export team will review your netting specifications and email an official pro-forma invoice to <span className="text-red-400 font-mono font-bold">{formData.email}</span> within 12 hours.
            </p>

            <div className="bg-white/5 p-4 rounded-2xl max-w-sm mx-auto text-left font-mono text-[11px] space-y-1 text-neutral-300">
              <div className="text-red-400 font-bold">REFERENCE #KR-2026-{Math.floor(1000 + Math.random() * 9000)}</div>
              <div>App: {formData.sportApplication}</div>
              <div>Gauge: {formData.cordThickness} | Est: {formData.quantitySqm} m²</div>
            </div>

            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase"
            >
              Close Window
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default QuoteModal;
