import React from 'react';
import { COMPANY_DETAILS } from '../data/companyData';
import { APP_IMAGES } from '../assets/images';
import { 
  Building2, 
  Layers, 
  ShieldCheck, 
  MapPin, 
  Users, 
  CheckCircle2, 
  PhoneCall, 
  Cpu, 
  Workflow,
  Check
} from 'lucide-react';

interface AboutSectionProps {
  onOpenQuoteModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenQuoteModal }) => {
  const steps = [
    {
      num: '01',
      title: 'Consult & Architectural Audit',
      desc: 'We conduct comprehensive site surveys, RF heatmaps, power audits, and network assessments to understand your workload dynamics.'
    },
    {
      num: '02',
      title: 'Unbiased Multi-OEM Sourcing',
      desc: 'Because we partner with Dell, HPE, Cisco, Fortinet, and Honeywell, we tailor the exact best-in-class hardware without single-brand bias.'
    },
    {
      num: '03',
      title: 'Turnkey Civil & IT Integration',
      desc: 'Our engineering crews handle physical conduit, fiber terminations, rack-mounting, server clustering, ERP database deployment, and testing.'
    },
    {
      num: '04',
      title: 'Lifecycle SLA & 24/7 Managed NOC',
      desc: 'Continuous preventive maintenance, local spare parts buffers, and rapid 4-hour on-site MTTR response across NCR and North India.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-950 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono font-bold uppercase tracking-wider text-teal-400">
            <Building2 className="w-3.5 h-3.5 text-teal-400" />
            <span>About Infobeyond Technologies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            A Trusted Systems Integrator & Multi-OEM Solutions Partner
          </h2>
          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            Headquartered in Ghaziabad (Delhi NCR), <strong className="text-slate-200">IBTPL</strong> bridges the gap between complex hardware manufacturing and seamless real-world institutional operations.
          </p>
        </div>

        {/* 2-Column Story & Highlights Bento Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-12">
          
          {/* Left Column: Narrative Bento Card */}
          <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-xl">
            <div className="space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base">
              <p>
                Founded with the conviction that enterprises and higher education institutions deserve transparent, carrier-agnostic, and vendor-neutral technology architectures, <strong className="text-white">Infobeyond Technologies Pvt Ltd (IBTPL)</strong> has evolved into a premier systems integration firm across Northern India and beyond.
              </p>
              <p>
                Rather than forcing our clients into proprietary ecosystems, we harness deep certified alliances with global technology leaders—including <strong className="text-teal-300">Dell Technologies, Hewlett Packard Enterprise, Lenovo, Cisco Systems, Fortinet, Hikvision, and Honeywell</strong>.
              </p>
              <p>
                From installing 1,000+ CCTV camera AI security grids for sprawling 50-acre university campuses to delivering high-resilience 1:1 Internet Leased Lines and paperless university management ERPs, our certified engineers take end-to-end responsibility from concept to commissioning.
              </p>
            </div>

            {/* Core Values Badge Bento Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-6 mt-6 border-t border-slate-800">
              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-800 flex items-start gap-3 hover:border-teal-500/40 transition-colors">
                <ShieldCheck className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-white">Single Point of Contact</h4>
                  <p className="text-xs text-slate-400 mt-0.5">No finger-pointing between cabling, hardware, and ISP vendors.</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-800 flex items-start gap-3 hover:border-teal-500/40 transition-colors">
                <MapPin className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-white">Strategic NCR Hub</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Rapid logistics & deployment base in Indirapuram, Ghaziabad.</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-800 flex items-start gap-3 hover:border-teal-500/40 transition-colors">
                <Users className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-white">Higher-Ed Specialists</h4>
                  <p className="text-xs text-slate-400 mt-0.5">In-depth expertise in NAAC, NIRF, fee gates & student lifecycle.</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-800 flex items-start gap-3 hover:border-teal-500/40 transition-colors">
                <Cpu className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-white">Tier-1 Hardware SLA</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Authentic OEM warranties, genuine spares and factory support packs.</p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={onOpenQuoteModal}
                className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-6 py-3 rounded-xl shadow-md transition-colors text-sm cursor-pointer"
              >
                <PhoneCall className="w-4 h-4 text-slate-950" />
                <span>Schedule a Consultation with Our Solution Architects</span>
              </button>
            </div>
          </div>

          {/* Right Column: Visual Architecture & Team Bento Card */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Engineering Team Photograph Card */}
            <div className="w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl group relative">
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <img
                  src={APP_IMAGES.itEngineeringTeam}
                  alt="Infobeyond IT Systems Engineers and Network Architects Reviewing Infrastructure Schematics"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs">
                  <span className="bg-slate-950/80 backdrop-blur-md border border-slate-700/60 px-3 py-1.5 rounded-full text-teal-400 font-mono font-semibold flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" />
                    <span>Certified Engineering Desk</span>
                  </span>
                  <span className="bg-teal-500/90 text-slate-950 px-2.5 py-1 rounded-md font-bold text-[11px]">
                    NCR Hub
                  </span>
                </div>
              </div>

              {/* Quick Institutional Profile Sub-card */}
              <div className="p-6 space-y-3 text-xs sm:text-sm bg-slate-900/90">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-teal-400">Institutional Profile</span>
                    <h3 className="text-base font-bold text-white mt-0.5">Infobeyond Technologies Pvt Ltd</h3>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-teal-500 text-slate-950 flex items-center justify-center font-extrabold text-xs shadow-sm">
                    IB
                  </div>
                </div>

                <div className="space-y-2.5 pt-1">
                  <div className="flex justify-between py-1 border-b border-slate-800/80 text-xs">
                    <span className="text-slate-400">Headquarters</span>
                    <span className="font-semibold text-white text-right">Indirapuram, Ghaziabad (NCR)</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800/80 text-xs">
                    <span className="text-slate-400">Operational Reach</span>
                    <span className="font-semibold text-white text-right">Delhi NCR & Pan-India</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800/80 text-xs">
                    <span className="text-slate-400">Primary Model</span>
                    <span className="font-semibold text-teal-400 text-right">Multi-OEM Turnkey Integrator</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800/80 text-xs">
                    <span className="text-slate-400">Key Deliverables</span>
                    <span className="font-semibold text-white text-right">ELV, WAN, Campus ERP, Servers</span>
                  </div>
                </div>

                <div className="p-3.5 mt-3 rounded-2xl bg-slate-800/50 border border-slate-700/60 text-xs text-slate-300">
                  <p className="leading-relaxed">
                    <strong className="text-teal-400">Direct Engineering Line:</strong> Call <a href={`tel:${COMPANY_DETAILS.phoneRaw}`} className="text-white underline hover:text-teal-300 font-bold">{COMPANY_DETAILS.phone}</a> for institutional tenders or project BOQ analysis.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* 4-Step Lifecycle Process Bento Grid */}
        <div className="mt-8 pt-10 border-t border-slate-800">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Our Turnkey Integration Methodology
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Engineered for predictable timelines, transparent budgeting, and zero downtime.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((s, idx) => (
              <div key={idx} className="p-6 rounded-3xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-teal-500/50 transition-all duration-200 group flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-2xl font-extrabold text-teal-400">
                      {s.num}
                    </span>
                    <Workflow className="w-5 h-5 text-slate-600 group-hover:text-teal-400 transition-colors" />
                  </div>
                  <h4 className="font-bold text-base text-white mb-2 leading-snug">
                    {s.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
