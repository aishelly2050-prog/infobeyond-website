import React from 'react';
import { COMPANY_DETAILS, SOLUTIONS } from '../data/companyData';
import { APP_IMAGES } from '../assets/images';
import { 
  ArrowRight, 
  ShieldCheck, 
  Network, 
  GraduationCap, 
  Server, 
  CheckCircle2, 
  Sparkles,
  PhoneCall,
  Sliders,
  Activity
} from 'lucide-react';

interface HeroProps {
  onOpenQuoteModal: (initialInterest?: string) => void;
  onSelectSolution: (solutionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal, onSelectSolution }) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative bg-slate-950 text-slate-100 overflow-hidden pt-4 pb-16 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          
          {/* Main Hero Card (Span 8 cols) with Photorealistic Data Center Background Overlay */}
          <div className="md:col-span-12 lg:col-span-8 bg-slate-900 rounded-3xl p-8 sm:p-10 border border-slate-800 relative overflow-hidden group flex flex-col justify-between min-h-[440px] shadow-2xl">
            {/* Background Image with Dark Gradient Mask */}
            <div className="absolute inset-0 z-0">
              <img
                src={APP_IMAGES.heroDatacenter}
                alt="Infobeyond Enterprise High-Density Datacenter & NOC"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center opacity-30 group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-900/40" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-teal-400 font-mono text-xs sm:text-sm tracking-widest uppercase">
                  Systems Integration & Infrastructure
                </span>
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4 text-white tracking-tight">
                Powering India's Institutions <br className="hidden sm:inline" />
                with <span className="text-teal-400">Integrated IT</span>.
              </h1>

              <p className="text-slate-300 text-base sm:text-lg max-w-xl mb-6 leading-relaxed">
                Delivering end-to-end ELV surveillance, enterprise SD-WAN connectivity, multi-OEM servers, and campus management software across the nation.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3.5 items-center pt-2">
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal()}
                  className="bg-white text-slate-950 px-6 py-3 rounded-xl font-bold text-sm hover:bg-slate-100 active:scale-95 transition-all shadow-md cursor-pointer flex items-center gap-2"
                  id="hero-talk-expert-btn"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Talk to an Expert</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('solutions')}
                  className="border border-slate-700 bg-slate-900/60 backdrop-blur-sm hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-bold text-sm transition-all cursor-pointer flex items-center gap-2"
                  id="hero-explore-solutions-btn"
                >
                  <span>View Solutions</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('interactive-estimator')}
                  className="bg-teal-500/10 border border-teal-500/30 text-teal-300 hover:bg-teal-500/20 backdrop-blur-sm px-4 py-3 rounded-xl font-bold text-xs sm:text-sm transition-colors flex items-center gap-2 cursor-pointer"
                  id="hero-configurator-link"
                >
                  <Sliders className="w-4 h-4 text-teal-400" />
                  <span>Solution Configurator</span>
                </button>
              </div>
            </div>

            {/* Live Telemetry Floating Pill */}
            <div className="relative z-10 mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-300 font-mono">
                <Activity className="w-3.5 h-3.5 text-teal-400" />
                <span>NOC Status: <strong>Operational (99.9% SLA)</strong></span>
              </div>
              <span className="text-slate-400 font-mono text-[11px]">
                Delhi NCR Hub • Pan-India Execution
              </span>
            </div>

            {/* Glowing Tech Orb Backdrop */}
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
          </div>

          {/* Experience & Trust Bento Card (Span 4 cols) */}
          <div className="md:col-span-6 lg:col-span-4 bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-800 flex items-center justify-between shadow-xl">
            <div>
              <p className="text-4xl font-extrabold text-white tracking-tight">15+</p>
              <p className="text-xs text-slate-400 uppercase font-mono tracking-wider mt-1">
                Years Experience in NCR
              </p>
              <p className="text-xs text-teal-400 font-medium mt-1">
                150+ Turnkey Deployments
              </p>
            </div>
            <div className="w-14 h-14 bg-slate-800/80 rounded-2xl flex items-center justify-center border border-slate-700/60 text-teal-400 shadow-inner">
              <ShieldCheck className="w-7 h-7" />
            </div>
          </div>

          {/* Sectors Served Bento Card (Span 4 cols) */}
          <div className="md:col-span-6 lg:col-span-4 bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase font-mono tracking-widest">
                  Sectors Served
                </h3>
                <span className="text-[10px] text-teal-400 font-semibold bg-teal-950/80 border border-teal-800/80 px-2 py-0.5 rounded-full">
                  Pan-India
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { name: 'Higher Ed', id: 'sectors' },
                  { name: 'Enterprise', id: 'sectors' },
                  { name: 'Public Sector', id: 'sectors' },
                  { name: 'Healthcare', id: 'sectors' },
                ].map((sec, idx) => (
                  <div
                    key={idx}
                    onClick={() => scrollToSection(sec.id)}
                    className="bg-slate-800/50 hover:bg-slate-800 p-3 rounded-xl text-xs flex items-center gap-2 text-slate-200 border border-slate-800/80 cursor-pointer transition-colors"
                  >
                    <div className="w-2 h-2 bg-teal-500 rounded-full shrink-0"></div>
                    <span className="font-medium truncate">{sec.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
              <span>Tailored compliance architectures</span>
              <ArrowRight className="w-3 h-3 text-teal-400" />
            </div>
          </div>

          {/* Core Solutions Bento Card (Span 4 cols) */}
          <div className="md:col-span-6 lg:col-span-4 bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">Core Solutions</h3>
              <span className="text-xs text-slate-400 font-mono">Turnkey</span>
            </div>
            
            <div className="space-y-2.5">
              {[
                { id: 'elv-systems', title: 'ELV Systems', desc: 'CCTV, Fire Alarm, Automation' },
                { id: 'wan-connectivity', title: 'WAN Connectivity', desc: 'SD-WAN, MPLS, Leased Lines' },
                { id: 'university-erp', title: 'University ERP', desc: 'Integrated Management Suite' },
                { id: 'it-infrastructure', title: 'Infrastructure', desc: 'Servers, SAN, Networking' },
              ].map((sol) => (
                <div
                  key={sol.id}
                  onClick={() => {
                    onSelectSolution(sol.id);
                    scrollToSection('solutions');
                  }}
                  className="group p-3 rounded-2xl bg-slate-800/30 border border-slate-800 hover:border-teal-500/50 hover:bg-slate-800/60 transition-all cursor-pointer flex items-center justify-between"
                >
                  <div>
                    <p className="font-bold text-sm text-white group-hover:text-teal-400 transition-colors">
                      {sol.title}
                    </p>
                    <p className="text-xs text-slate-400">{sol.desc}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-teal-400 group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                </div>
              ))}
            </div>
          </div>

          {/* Why IBTPL Bento Card (Span 4 cols) */}
          <div className="md:col-span-6 lg:col-span-4 bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-white mb-4">Why IBTPL?</h3>
              <ul className="space-y-3.5">
                {[
                  { title: 'Multi-OEM Flexibility', desc: 'Dell, HPE, Cisco, Honeywell & Hikvision' },
                  { title: 'Pan-India Delivery', desc: 'Strategic NCR hub with national project reach' },
                  { title: 'End-to-End Execution', desc: 'Design, civil conduit, deployment & AMC SLA' },
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="mt-0.5 w-5 h-5 flex-shrink-0 bg-teal-500/20 border border-teal-500/30 rounded flex items-center justify-center text-teal-400 text-xs font-bold">
                      ✓
                    </div>
                    <div className="text-sm">
                      <p className="font-bold text-white leading-snug">{item.title}</p>
                      <p className="text-xs text-slate-400">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>Guaranteed Response:</span>
              <span className="text-teal-400 font-bold">4-Hr NCR Field MTTR</span>
            </div>
          </div>

          {/* Contact HQ Bento Card (Span 4 cols, High Contrast Teal Accent) */}
          <div className="md:col-span-12 lg:col-span-4 bg-teal-500 rounded-3xl p-6 sm:p-7 text-slate-950 flex flex-col justify-between shadow-xl shadow-teal-500/20">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold tracking-tight">Contact HQ</h3>
                <span className="text-xs font-bold bg-slate-950/10 px-2 py-0.5 rounded-full uppercase">
                  Ghaziabad
                </span>
              </div>
              <p className="text-xs sm:text-sm font-medium opacity-90 mt-2 leading-relaxed">
                243, 1, Shakti Khand, Sector 10,<br />
                Indirapuram, Ghaziabad, UP 201014
              </p>
              <a
                href={`tel:${COMPANY_DETAILS.phoneRaw}`}
                className="text-2xl sm:text-3xl font-extrabold mt-4 block tracking-tight hover:opacity-80 transition-opacity"
              >
                {COMPANY_DETAILS.phone}
              </a>
            </div>

            <div className="space-y-2.5 mt-6">
              <div className="w-full bg-slate-950/10 p-3 rounded-xl flex items-center gap-2.5 text-xs sm:text-sm font-semibold">
                <div className="w-2.5 h-2.5 bg-slate-950 rounded-full animate-pulse shrink-0"></div>
                <span>Available: Mon–Sat 9:00 AM–5:00 PM</span>
              </div>
              <a
                href={COMPANY_DETAILS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-slate-950 text-white py-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 hover:bg-slate-900 active:scale-95 transition-all shadow-md"
              >
                <span>Connect via WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
