import React, { useState } from 'react';
import { SOLUTIONS } from '../data/companyData';
import { SolutionItem } from '../types';
import { 
  ShieldCheck, 
  Network, 
  GraduationCap, 
  Boxes, 
  Server, 
  Headset, 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  X, 
  Building2, 
  FileText,
  PhoneCall,
  Sparkles
} from 'lucide-react';

interface SolutionsSectionProps {
  onOpenQuoteModal: (solutionTitle?: string) => void;
  selectedSolutionId?: string | null;
}

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({ 
  onOpenQuoteModal,
  selectedSolutionId 
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [detailModalSolution, setDetailModalSolution] = useState<SolutionItem | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return ShieldCheck;
      case 'Network':
        return Network;
      case 'GraduationCap':
        return GraduationCap;
      case 'Boxes':
        return Boxes;
      case 'Server':
        return Server;
      case 'Headset':
        return Headset;
      default:
        return Layers;
    }
  };

  const categories = [
    { id: 'all', label: 'All Solutions' },
    { id: 'elv', label: 'ELV Systems' },
    { id: 'network', label: 'WAN & Connectivity' },
    { id: 'erp', label: 'University ERP' },
    { id: 'software', label: 'Enterprise Software' },
    { id: 'hardware', label: 'Compute & Servers' },
    { id: 'consulting', label: 'Consulting & AMC' },
  ];

  const filteredSolutions = activeCategory === 'all'
    ? SOLUTIONS
    : SOLUTIONS.filter(s => s.category === activeCategory);

  return (
    <section id="solutions" className="py-20 bg-slate-950 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-teal-400 text-xs font-mono font-bold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5 text-teal-400" />
            <span>Turnkey Core Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Integrated Systems & Infrastructure Solutions
          </h2>
          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            Engineered with multi-OEM precision to fulfill the demanding technology requirements of modern university campuses, corporate headquarters, and industrial facilities.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-teal-500 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 6-Card Bento Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSolutions.map((sol) => {
            const Icon = getIcon(sol.iconName);
            const isHighlighted = selectedSolutionId === sol.id;

            return (
              <div
                key={sol.id}
                id={`sol-card-${sol.id}`}
                className={`bg-slate-900/80 rounded-3xl border overflow-hidden flex flex-col justify-between transition-all duration-200 hover:border-teal-500/50 hover:bg-slate-900 group relative shadow-xl ${
                  isHighlighted ? 'border-teal-400 ring-2 ring-teal-400/20' : 'border-slate-800'
                }`}
              >
                {/* Visual Image Header */}
                {sol.imageUrl && (
                  <div className="relative h-44 w-full overflow-hidden border-b border-slate-800">
                    <img
                      src={sol.imageUrl}
                      alt={sol.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                    
                    {/* Badge on Top of Image */}
                    <div className="absolute top-4 right-4">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider bg-slate-950/80 backdrop-blur-md text-teal-300 border border-teal-500/30 px-3 py-1 rounded-full shadow-sm">
                        {sol.badge}
                      </span>
                    </div>

                    {/* Icon on bottom left of Image */}
                    <div className="absolute -bottom-4 left-6">
                      <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-700/80 text-teal-400 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                )}

                <div className="p-7 sm:p-8 pt-6 flex-grow flex flex-col justify-between">
                  <div>
                    {!sol.imageUrl && (
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700/60 text-teal-400 flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider bg-teal-500/10 text-teal-300 border border-teal-500/20 px-3 py-1 rounded-full">
                          {sol.badge}
                        </span>
                      </div>
                    )}

                    {/* Title & Short Description */}
                    <h3 className="text-xl font-bold text-white group-hover:text-teal-400 transition-colors mb-2.5 leading-snug">
                      {sol.title}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-5">
                      {sol.shortDescription}
                    </p>

                    {/* Key Capabilities List */}
                    <div className="space-y-2 border-t border-slate-800/80 pt-4 mb-5">
                      <span className="text-[11px] uppercase font-mono font-bold text-slate-500 tracking-wider">Key Specifications:</span>
                      {sol.keyFeatures.slice(0, 3).map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* OEM Brands Associated */}
                    <div className="mb-4">
                      <span className="text-[10px] uppercase font-mono font-bold text-slate-500 tracking-wider block mb-1.5">
                        OEM Brand Alliances:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {sol.oemPartners.slice(0, 4).map((oem, idx) => (
                          <span key={idx} className="text-[10px] font-medium bg-slate-800 text-slate-300 px-2.5 py-1 rounded-lg border border-slate-700/60">
                            {oem}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Actions */}
                  <div className="pt-4 mt-2 border-t border-slate-800/80 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setDetailModalSolution(sol)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-400 hover:text-teal-300 transition-colors cursor-pointer"
                    >
                      <span>View Architecture</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenQuoteModal(sol.title)}
                      className="text-xs font-bold bg-white hover:bg-slate-100 text-slate-950 px-3.5 py-2 rounded-xl transition-colors cursor-pointer shadow-sm"
                    >
                      Get Quote
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Solution Deep Dive Modal */}
        {detailModalSolution && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-150">
            <div className="bg-slate-900 text-slate-100 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-800 animate-in zoom-in-95 duration-150 p-6 sm:p-8 relative">
              
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setDetailModalSolution(null)}
                className="absolute top-5 right-5 z-20 p-2 rounded-xl bg-slate-950/80 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer border border-slate-800 backdrop-blur-sm"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Image Header */}
              {detailModalSolution.imageUrl && (
                <div className="relative h-48 -mx-6 sm:-mx-8 -mt-6 sm:-mt-8 mb-6 overflow-hidden rounded-t-3xl border-b border-slate-800">
                  <img
                    src={detailModalSolution.imageUrl}
                    alt={detailModalSolution.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider bg-teal-500/90 text-slate-950 px-3 py-1 rounded-full shadow-md">
                      {detailModalSolution.badge}
                    </span>
                  </div>
                </div>
              )}

              {!detailModalSolution.imageUrl && (
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider bg-teal-500/10 text-teal-400 border border-teal-500/30 px-3 py-1 rounded-full">
                    {detailModalSolution.badge}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Turnkey Integration Scope</span>
                </div>
              )}

              <h3 className="text-2xl font-bold text-white mb-3">
                {detailModalSolution.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {detailModalSolution.fullDescription}
              </p>

              {/* Technical Specifications */}
              <div className="space-y-4 mb-6">
                <h4 className="font-bold text-sm text-slate-200 uppercase tracking-wide">
                  Complete Technical Capabilities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {detailModalSolution.keyFeatures.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300 bg-slate-800/40 p-3 rounded-xl border border-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deliverables Scope */}
              <div className="space-y-3 mb-6 bg-slate-950 border border-slate-800 p-5 rounded-2xl">
                <h4 className="font-bold text-xs font-mono uppercase tracking-wider text-teal-400 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>IBTPL Engineering Handover Deliverables</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                  {detailModalSolution.deliverables.map((del, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ideal Sectors & Associated OEMs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs mb-8">
                <div className="p-4 bg-slate-800/40 rounded-2xl border border-slate-800">
                  <span className="font-bold text-slate-200 block mb-1">Ideal Sector Fit:</span>
                  <span className="text-slate-400">{detailModalSolution.idealFor}</span>
                </div>
                <div className="p-4 bg-slate-800/40 rounded-2xl border border-slate-800">
                  <span className="font-bold text-slate-200 block mb-1">OEM Brands Integrated:</span>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {detailModalSolution.oemPartners.map((oem, idx) => (
                      <span key={idx} className="bg-slate-800 text-teal-300 font-semibold px-2.5 py-0.5 rounded-lg border border-slate-700/60 text-[11px]">
                        {oem}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setDetailModalSolution(null)}
                  className="w-full sm:w-auto px-4 py-2.5 text-xs font-semibold text-slate-400 hover:text-white cursor-pointer"
                >
                  Close Specification
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = detailModalSolution.title;
                    setDetailModalSolution(null);
                    onOpenQuoteModal(title);
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl shadow-md text-xs cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Request BOQ / Custom Quotation</span>
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
