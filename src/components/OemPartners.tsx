import React, { useState } from 'react';
import { OEM_PARTNERS } from '../data/companyData';
import { Layers, ShieldCheck, Check, Sparkles, ExternalLink } from 'lucide-react';

export const OemPartners: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = [
    'All',
    'Compute & Storage',
    'Networking & Security',
    'ELV & Surveillance',
    'Power & Infrastructure'
  ];

  const filteredPartners = activeCategory === 'All'
    ? OEM_PARTNERS
    : OEM_PARTNERS.filter(p => p.category === activeCategory);

  return (
    <section id="oem-partners" className="py-20 bg-slate-950 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-teal-400 text-xs font-mono font-bold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5 text-teal-400" />
            <span>OEM Ecosystem & Tier Alliances</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Multi-OEM Technology Partners
          </h2>
          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            We partner directly with leading tier-1 hardware and software manufacturers to ensure transparent procurement, factory-direct warranty, and rapid RMA replacement.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-teal-500 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Partners Bento Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredPartners.map((partner) => (
            <div
              key={partner.id}
              className="bg-slate-900/70 rounded-3xl border border-slate-800 p-6 shadow-xl hover:shadow-2xl hover:border-teal-500/50 hover:bg-slate-900 transition-all duration-200 group flex flex-col justify-between"
            >
              <div>
                {/* Logo Badge & Category */}
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 px-3.5 bg-slate-800 border border-slate-700/60 rounded-xl flex items-center justify-center text-teal-400 font-mono font-extrabold text-xs tracking-wider group-hover:border-teal-400/50 transition-colors">
                    {partner.logoPlaceholder}
                  </div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700/60">
                    {partner.category}
                  </span>
                </div>

                <h3 className="font-bold text-base text-white group-hover:text-teal-400 transition-colors">
                  {partner.name}
                </h3>
                
                <p className="text-xs text-teal-400 font-mono mt-0.5 mb-2.5">
                  {partner.specialization}
                </p>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {partner.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
                <span>Authorized Procurement & SLA</span>
              </div>
            </div>
          ))}
        </div>

        {/* OEM Partner Callout Bento Box */}
        <div className="mt-12 p-6 rounded-3xl bg-slate-900 border border-slate-800 text-center max-w-2xl mx-auto shadow-xl">
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            <strong className="text-white font-semibold">Need a specific brand not listed above?</strong> We work with an open vendor ecosystem and can procure, integrate, and support custom OEM hardware per your institutional tender specifications.
          </p>
        </div>

      </div>
    </section>
  );
};
