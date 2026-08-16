import React, { useState } from 'react';
import { UNIVERSITY_ERP_MODULES } from '../data/companyData';
import { APP_IMAGES } from '../assets/images';
import { 
  GraduationCap, 
  UserCheck, 
  CreditCard, 
  BookOpen, 
  Award, 
  Home, 
  Library, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  Layers, 
  ShieldAlert, 
  FileSpreadsheet,
  CheckCircle,
  Users,
  Building
} from 'lucide-react';

interface UniversityErpProps {
  onOpenQuoteModal: (topic?: string) => void;
}

export const UniversityErpDeepDive: React.FC<UniversityErpProps> = ({ onOpenQuoteModal }) => {
  const [activeModuleId, setActiveModuleId] = useState<string>('admissions');

  const getModuleIcon = (iconName: string) => {
    switch (iconName) {
      case 'UserCheck':
        return UserCheck;
      case 'CreditCard':
        return CreditCard;
      case 'BookOpen':
        return BookOpen;
      case 'Award':
        return Award;
      case 'Home':
        return Home;
      case 'Library':
        return Library;
      default:
        return GraduationCap;
    }
  };

  const activeModule = UNIVERSITY_ERP_MODULES.find(m => m.id === activeModuleId) || UNIVERSITY_ERP_MODULES[0];
  const ActiveIcon = getModuleIcon(activeModule.iconName);

  const complianceBadges = [
    'NEP 2020 Aligned',
    'NAAC Criteria 1–7 Reports',
    'DigiLocker & ABC ID Ready',
    'Multi-Campus Multi-Tenant',
    'OBE Matrix Computation',
    'Role-Based Granular Access'
  ];

  return (
    <section id="university-erp" className="py-20 bg-slate-950 text-slate-100 border-b border-slate-800 relative overflow-hidden">
      {/* Subtle Glow Backdrop */}
      <div className="absolute top-1/4 -right-24 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-24 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Eyebrow & Title */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-teal-400 text-xs font-mono font-bold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5 text-teal-400" />
            <span>Higher Education Flagship Platform</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Integrated University Management ERP
          </h2>
          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            A comprehensive, unified digital operating system tailored for state & private universities, engineering institutes, and multi-campus colleges across India.
          </p>
        </div>

        {/* Compliance Badges Strip */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {complianceBadges.map((badge, idx) => (
            <span key={idx} className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300">
              <CheckCircle className="w-3.5 h-3.5 text-teal-400 shrink-0" />
              <span>{badge}</span>
            </span>
          ))}
        </div>

        {/* Interactive Module Explorer: 2-Column Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: 6 Module Selector Tabs */}
          <div className="lg:col-span-5 space-y-2.5">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 block mb-2 px-1">
              Select ERP Lifecycle Module:
            </span>

            {UNIVERSITY_ERP_MODULES.map((mod) => {
              const Icon = getModuleIcon(mod.iconName);
              const isActive = activeModuleId === mod.id;

              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveModuleId(mod.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 border-teal-400 text-white shadow-xl shadow-teal-500/10'
                      : 'bg-slate-900/40 hover:bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isActive ? 'bg-teal-500 text-slate-950 font-bold' : 'bg-slate-800 text-teal-400 border border-slate-700/60'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm leading-snug">{mod.title}</h4>
                      <p className="text-xs text-slate-400 mt-0.5">{mod.subtitle}</p>
                    </div>
                  </div>

                  <ArrowRight className={`w-4 h-4 transition-transform ${
                    isActive ? 'text-teal-400 translate-x-0.5' : 'text-slate-600'
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed Active Module Bento Card with High-Tech Campus Visual */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative">
              
              {/* Top Visual Mockup Header */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden border-b border-slate-800">
                <img
                  src={APP_IMAGES.smartUniversity}
                  alt="Modern Smart University Campus Digital ERP Implementation"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-transparent to-transparent" />

                {/* Floating Campus Badge */}
                <div className="absolute bottom-3 left-6 right-6 flex items-center justify-between">
                  <div className="flex items-center gap-2 bg-slate-950/80 backdrop-blur-md border border-slate-700/60 px-3 py-1.5 rounded-full text-xs font-mono text-teal-300">
                    <Building className="w-3.5 h-3.5 text-teal-400" />
                    <span>Campus360 Digital Operating System</span>
                  </div>
                  <span className="text-[11px] font-mono font-bold bg-teal-500/90 text-slate-950 px-2.5 py-1 rounded-md">
                    Live UI Preview
                  </span>
                </div>
              </div>

              <div className="p-7 sm:p-8 pt-5">
                {/* Header */}
                <div className="flex items-start justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-teal-400 flex items-center justify-center shadow-inner">
                      <ActiveIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-mono font-bold text-teal-400 uppercase tracking-wider">Active Module Scope</span>
                      <h3 className="text-xl sm:text-2xl font-bold text-white mt-0.5">
                        {activeModule.title}
                      </h3>
                    </div>
                  </div>

                  <span className="hidden sm:inline-block text-xs font-mono bg-slate-800 text-slate-300 px-3 py-1.5 rounded-xl border border-slate-700/60">
                    {activeModule.subtitle}
                  </span>
                </div>

                {/* Module Capabilities List */}
                <div className="my-5 space-y-3">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                    Key Automated Workflows & Controls:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeModule.capabilities.map((cap, idx) => (
                      <div key={idx} className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800 text-xs text-slate-300 flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Institutional Benefit Box */}
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-slate-800 mb-6">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-mono font-bold text-teal-400 uppercase tracking-wide">Measurable Institutional Impact</span>
                      <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                        {activeModule.benefit}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="text-xs text-slate-400 font-mono">
                    Cloud SaaS / Private Campus Tier
                  </div>
                  
                  <button
                    type="button"
                    onClick={() => onOpenQuoteModal(`University ERP - ${activeModule.title}`)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl shadow-md cursor-pointer transition-colors"
                  >
                    <span>Request Live Campus ERP Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
