import React from 'react';
import { DIFFERENTIATORS } from '../data/companyData';
import { 
  Shuffle, 
  GitMerge, 
  Award, 
  MapPin, 
  CheckCircle2, 
  ShieldCheck, 
  Cpu, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface WhyChooseUsProps {
  onOpenQuoteModal: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenQuoteModal }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shuffle':
        return Shuffle;
      case 'GitMerge':
        return GitMerge;
      case 'Award':
        return Award;
      case 'MapPin':
        return MapPin;
      default:
        return ShieldCheck;
    }
  };

  return (
    <section className="py-20 bg-slate-950 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-teal-400 text-xs font-mono font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-teal-400" />
            <span>The Infobeyond Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Why Institutions & Enterprises Choose IBTPL
          </h2>
          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            Delivering the agility of a responsive local systems integrator with the direct backing and authorized warranties of global technology giants.
          </p>
        </div>

        {/* 4 Differentiators Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {DIFFERENTIATORS.map((item, idx) => {
            const Icon = getIcon(item.iconName);
            return (
              <div
                key={item.id}
                className="p-7 sm:p-8 rounded-3xl bg-slate-900/70 border border-slate-800 hover:border-teal-500/50 hover:bg-slate-900 transition-all duration-200 group flex flex-col justify-between shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700/60 text-teal-400 flex items-center justify-center group-hover:scale-105 transition-transform shadow-inner">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-sm font-bold text-teal-400/80">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-teal-400 transition-colors mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-800/80 flex items-center gap-2 text-xs font-mono text-teal-400">
                  <CheckCircle2 className="w-4 h-4 text-teal-400" />
                  <span>Certified Engineering & Verified SLAs</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Single Vendor Comparison Bento Card */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 border border-slate-800 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-2 text-center lg:text-left">
            <h4 className="text-xl sm:text-2xl font-bold text-white">
              Tired of Managing Multiple Conflicting IT Vendors?
            </h4>
            <p className="text-sm text-slate-400 max-w-2xl">
              Consolidate your surveillance cabling, leased lines, server racks, and university ERP under a single accountable contract with guaranteed 99.9% uptime.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenQuoteModal}
            className="shrink-0 inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-teal-500/20 transition-colors text-sm cursor-pointer"
          >
            <span>Request an Infrastructure Audit</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
