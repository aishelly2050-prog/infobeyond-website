import React from 'react';
import { SECTORS } from '../data/companyData';
import { 
  GraduationCap, 
  Building2, 
  Landmark, 
  Activity, 
  Factory, 
  CheckCircle2, 
  ArrowRight,
  Briefcase
} from 'lucide-react';

interface SectorsServedProps {
  onOpenQuoteModal: (sectorTitle?: string) => void;
}

export const SectorsServed: React.FC<SectorsServedProps> = ({ onOpenQuoteModal }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap':
        return GraduationCap;
      case 'Building2':
        return Building2;
      case 'Landmark':
        return Landmark;
      case 'Activity':
        return Activity;
      case 'Factory':
        return Factory;
      default:
        return Briefcase;
    }
  };

  return (
    <section id="sectors" className="py-20 bg-slate-950 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-teal-400 text-xs font-mono font-bold uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5 text-teal-400" />
            <span>Target Sectors & Verticals</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Tailored IT & ELV Solutions by Industry
          </h2>
          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            Every sector has unique regulatory, security, and bandwidth demands. We engineer purpose-built solution stacks for each domain.
          </p>
        </div>

        {/* 5 Sectors Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SECTORS.map((sector) => {
            const Icon = getIcon(sector.iconName);
            return (
              <div
                key={sector.id}
                className="bg-slate-900/80 rounded-3xl border border-slate-800 overflow-hidden flex flex-col justify-between hover:bg-slate-900 hover:border-teal-500/50 hover:shadow-xl transition-all duration-200 group"
              >
                {/* Sector Image Header */}
                {sector.imageUrl && (
                  <div className="relative h-40 w-full overflow-hidden border-b border-slate-800">
                    <img
                      src={sector.imageUrl}
                      alt={sector.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                    
                    <div className="absolute top-3 right-3">
                      <span className="text-[10px] font-mono font-bold text-teal-300 bg-slate-950/80 backdrop-blur-md border border-teal-500/30 px-2.5 py-1 rounded-full shadow-sm">
                        {sector.highlight}
                      </span>
                    </div>

                    <div className="absolute -bottom-4 left-6">
                      <div className="w-11 h-11 rounded-xl bg-slate-900 border border-slate-700/80 text-teal-400 flex items-center justify-center group-hover:scale-105 transition-transform shadow-lg">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                )}

                <div className="p-7 sm:p-8 pt-6 flex-grow flex flex-col justify-between">
                  <div>
                    {!sector.imageUrl && (
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700/60 text-teal-400 flex items-center justify-center group-hover:scale-105 transition-transform shadow-inner">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-[11px] font-mono font-bold text-teal-300 bg-teal-500/10 border border-teal-500/20 px-3 py-1 rounded-full">
                          {sector.highlight}
                        </span>
                      </div>
                    )}

                    <h3 className="text-xl font-bold text-white group-hover:text-teal-400 transition-colors mb-1">
                      {sector.title}
                    </h3>
                    <p className="text-xs font-mono font-semibold text-teal-400 mb-3">
                      {sector.tagline}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-5">
                      {sector.description}
                    </p>

                    <div className="space-y-2 border-t border-slate-800/80 pt-4 mb-4">
                      <span className="text-[10px] uppercase font-mono font-bold text-slate-500 tracking-wider">
                        Deployed Solution Stack:
                      </span>
                      {sector.solutionsProvided.map((sol, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                          <span>{sol}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => onOpenQuoteModal(`Sector Inquiry: ${sector.title}`)}
                      className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-bold text-teal-400 group-hover:text-teal-300 hover:underline transition-colors cursor-pointer py-1"
                    >
                      <span>Request Sector-Specific Proposal</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
