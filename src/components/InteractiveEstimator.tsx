import React, { useState } from 'react';
import { 
  Sliders, 
  CheckSquare, 
  Square, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  Layers, 
  FileText,
  CheckCircle2,
  Building,
  GraduationCap
} from 'lucide-react';

interface EstimatorProps {
  onOpenQuoteModal: (proposalSummary?: string) => void;
}

export const InteractiveEstimator: React.FC<EstimatorProps> = ({ onOpenQuoteModal }) => {
  const [orgType, setOrgType] = useState<string>('university');
  const [scaleSize, setScaleSize] = useState<string>('medium');
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'elv-cctv',
    'wan-ill',
    'university-erp',
    'compute-servers'
  ]);

  const serviceOptions = [
    {
      id: 'elv-cctv',
      title: 'ELV AI Surveillance & Access Control',
      category: 'Physical Security',
      desc: 'IP CCTV cameras, biometric turnstiles, NVR command center & fire alarm.'
    },
    {
      id: 'wan-ill',
      title: 'WAN Leased Lines & SD-WAN Network',
      category: 'Connectivity',
      desc: '1:1 Symmetrical Internet Leased Line with redundant failover & Wi-Fi 6.'
    },
    {
      id: 'university-erp',
      title: 'University Management ERP (Campus360)',
      category: 'Software Automation',
      desc: 'Admissions, online fees, OBE academics, hostel & exam gradebooks.'
    },
    {
      id: 'compute-servers',
      title: 'Enterprise Compute & Server Racks',
      category: 'Data Center',
      desc: 'Tier-1 Dell/HPE rack servers, SAN storage, and online modular UPS.'
    },
    {
      id: 'structured-cabling',
      title: 'Structured Fiber & Cat6A Cabling',
      category: 'Infrastructure',
      desc: 'End-to-end backbone fiber optic ring, server racks & patch panels.'
    },
    {
      id: 'managed-amc',
      title: '24/7 Managed NOC & Comprehensive AMC',
      category: 'Support SLA',
      desc: 'Proactive health monitoring, on-site resident engineers & 4-hr SLA.'
    }
  ];

  const toggleService = (id: string) => {
    if (selectedServices.includes(id)) {
      setSelectedServices(selectedServices.filter(s => s !== id));
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  // Compute summary metadata
  const getTimeline = () => {
    if (selectedServices.length <= 2) return '2–4 Weeks Turnkey Execution';
    if (selectedServices.length <= 4) return '4–8 Weeks Turnkey Execution';
    return '8–12 Weeks Turnkey Execution';
  };

  const getRecommendedOems = () => {
    const oems: string[] = [];
    if (selectedServices.includes('elv-cctv')) oems.push('Hikvision', 'Honeywell', 'Matrix');
    if (selectedServices.includes('wan-ill')) oems.push('Cisco', 'Fortinet', 'Aruba');
    if (selectedServices.includes('compute-servers')) oems.push('Dell Technologies', 'HPE', 'Schneider APC');
    if (selectedServices.includes('structured-cabling')) oems.push('CommScope', 'D-Link');
    return Array.from(new Set(oems)).slice(0, 6);
  };

  const handleLaunchProposal = () => {
    const summary = `Custom Proposal Configurator: Org=${orgType.toUpperCase()}, Scale=${scaleSize.toUpperCase()}, Services=${selectedServices.join(', ')}`;
    onOpenQuoteModal(summary);
  };

  return (
    <section id="interactive-estimator" className="py-20 bg-slate-950 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-teal-400 text-xs font-mono font-bold uppercase tracking-wider">
            <Sliders className="w-3.5 h-3.5 text-teal-400" />
            <span>Interactive Solution Configurator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Build Your Custom Infrastructure Scope
          </h2>
          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            Select your institution or enterprise parameters to generate a recommended multi-OEM blueprint and request an official itemized BOQ proposal.
          </p>
        </div>

        {/* Configurator 2-Column Bento Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Configuration Controls Bento Card */}
          <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-3xl p-7 sm:p-9 space-y-7 shadow-xl">
            
            {/* Step 1: Organization Type */}
            <div>
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-teal-400 block mb-3">
                1. Select Organization Profile:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'university', label: 'Higher-Ed University', icon: GraduationCap },
                  { id: 'enterprise', label: 'Corporate Enterprise', icon: Building },
                  { id: 'healthcare', label: 'Hospital / Healthcare', icon: ShieldCheck },
                  { id: 'public-sector', label: 'Govt / Public Sector', icon: Layers },
                  { id: 'manufacturing', label: 'Factory / Real Estate', icon: Sliders },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setOrgType(item.id)}
                    className={`p-3.5 rounded-2xl border text-left text-xs font-semibold flex items-center gap-2.5 transition-all cursor-pointer ${
                      orgType === item.id
                        ? 'bg-teal-500 text-slate-950 border-teal-400 font-bold shadow-md shadow-teal-500/20'
                        : 'bg-slate-950/60 text-slate-300 border-slate-800 hover:bg-slate-800/60 hover:text-white'
                    }`}
                  >
                    <item.icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Deployment Scale */}
            <div>
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-teal-400 block mb-3">
                2. Deployment Size / User Capacity:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'small', label: 'Mid-Size', sub: 'Up to 500 users / 5-acre campus' },
                  { id: 'medium', label: 'Large', sub: '500–3,000 users / 20-acre campus' },
                  { id: 'mega', label: 'Mega Enterprise', sub: '3,000+ users / Multi-campus' },
                ].map((size) => (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setScaleSize(size.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      scaleSize === size.id
                        ? 'bg-slate-800 text-white border-teal-400 ring-1 ring-teal-500/40 shadow-sm'
                        : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    <span className="block font-bold text-xs text-white">{size.label}</span>
                    <span className="block text-[10px] text-slate-400 mt-0.5">{size.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Required Infrastructure Modules */}
            <div>
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-teal-400 block mb-3">
                3. Choose Required Infrastructure Modules ({selectedServices.length} selected):
              </label>
              <div className="space-y-2.5">
                {serviceOptions.map((svc) => {
                  const isChecked = selectedServices.includes(svc.id);
                  return (
                    <div
                      key={svc.id}
                      onClick={() => toggleService(svc.id)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                        isChecked
                          ? 'bg-slate-800/80 border-teal-500/60 text-white shadow-xs'
                          : 'bg-slate-950/60 border-slate-800/80 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5">
                          {isChecked ? (
                            <CheckSquare className="w-4 h-4 text-teal-400" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-600" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs sm:text-sm text-white">{svc.title}</span>
                            <span className="text-[10px] uppercase font-mono font-bold text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded-full border border-teal-500/20">
                              {svc.category}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1 leading-snug">{svc.desc}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic Proposal Output Blueprint Bento Card */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-7 sm:p-9 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-teal-400">Architecture Summary</span>
                <h3 className="text-xl font-bold text-white mt-0.5">Recommended Blueprint</h3>
              </div>
              <Sparkles className="w-5 h-5 text-teal-400" />
            </div>

            <div className="my-6 space-y-3.5 text-xs">
              
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 block mb-1">Target Organization Profile:</span>
                <span className="text-white font-bold text-sm capitalize">
                  {orgType.replace('-', ' ')} ({scaleSize.toUpperCase()} Scale)
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 block mb-2">Scope Breakdown ({selectedServices.length} Modules):</span>
                <div className="space-y-2">
                  {selectedServices.map((id) => {
                    const found = serviceOptions.find(s => s.id === id);
                    return (
                      <div key={id} className="flex items-center gap-2 text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                        <span className="truncate">{found?.title}</span>
                      </div>
                    );
                  })}
                  {selectedServices.length === 0 && (
                    <span className="text-slate-500 italic">Please select at least 1 module.</span>
                  )}
                </div>
              </div>

              {/* Recommended OEMs */}
              {getRecommendedOems().length > 0 && (
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <span className="text-slate-400 block mb-2">Integrated Multi-OEM Catalog:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {getRecommendedOems().map((oem, idx) => (
                      <span key={idx} className="bg-slate-800 text-teal-300 font-semibold px-2.5 py-1 rounded-lg text-[11px] border border-slate-700/60">
                        {oem}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Timeline & SLA */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                    <Clock className="w-3.5 h-3.5 text-teal-400" />
                    <span className="text-[11px]">Timeline</span>
                  </div>
                  <span className="text-white font-bold text-xs">{getTimeline()}</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
                    <span className="text-[11px]">Support SLA</span>
                  </div>
                  <span className="text-teal-400 font-bold text-xs">4-Hr NCR Field MTTR</span>
                </div>
              </div>

            </div>

            {/* CTA Button */}
            <div className="pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={handleLaunchProposal}
                disabled={selectedServices.length === 0}
                className="w-full inline-flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-teal-500/20 text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                id="estimator-request-quote-btn"
              >
                <FileText className="w-4 h-4" />
                <span>Request Itemized BOQ & Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[11px] text-center text-slate-400 mt-2 font-mono">
                Our solution architects in Ghaziabad will prepare a custom proposal within 24 hours.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
