import React from 'react';
import { COMPANY_DETAILS, SOLUTIONS } from '../data/companyData';
import { 
  Building, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ArrowUp, 
  ShieldCheck, 
  ExternalLink 
} from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About IBTPL', href: '#about' },
    { name: 'Solutions & Capabilities', href: '#solutions' },
    { name: 'University ERP (Campus360)', href: '#university-erp' },
    { name: 'Solution Configurator', href: '#interactive-estimator' },
    { name: 'OEM Technology Partners', href: '#oem-partners' },
    { name: 'Industry Verticals', href: '#sectors' },
    { name: 'Contact & RFQ', href: '#contact' },
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        
        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Col 1: Brand & Narrative (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-sky-700 flex items-center justify-center text-white font-extrabold text-base shadow-md">
                IB
              </div>
              <div>
                <h3 className="font-extrabold text-base text-white tracking-tight">
                  INFOBEYOND TECHNOLOGIES
                </h3>
                <span className="text-[11px] text-teal-400 font-semibold tracking-wider block uppercase">
                  Private Limited (IBTPL)
                </span>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed">
              A premier multi-OEM systems integrator and IT solutions partner based in Ghaziabad (Delhi NCR). We engineer, deploy, and maintain turnkey ELV surveillance, enterprise SD-WAN connectivity, university management ERP, and data center compute infrastructures.
            </p>

            <div className="pt-2 flex items-center gap-2 text-slate-300 font-medium">
              <ShieldCheck className="w-4 h-4 text-teal-400" />
              <span>Multi-OEM Certified • Pan-India Reach</span>
            </div>
          </div>

          {/* Col 2: Solutions (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider">
              Core Capabilities
            </h4>
            <ul className="space-y-2">
              {SOLUTIONS.map((sol) => (
                <li key={sol.id}>
                  <a
                    href={`#solutions`}
                    className="hover:text-teal-400 transition-colors flex items-center gap-1.5"
                  >
                    <span className="w-1 h-1 rounded-full bg-teal-500"></span>
                    <span>{sol.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="hover:text-teal-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Registered Office & Contacts (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider">
              Headquarters
            </h4>
            
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{COMPANY_DETAILS.address}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <a href={`tel:${COMPANY_DETAILS.phoneRaw}`} className="text-white hover:text-teal-300 font-bold">
                  {COMPANY_DETAILS.phone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <a href={`mailto:${COMPANY_DETAILS.email}`} className="text-slate-300 hover:text-teal-300">
                  {COMPANY_DETAILS.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{COMPANY_DETAILS.businessHours}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Strip: Copyright & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-slate-500 text-[11px] text-center sm:text-left">
            <p>© {new Date().getFullYear()} Infobeyond Technologies Pvt Ltd (IBTPL). All rights reserved.</p>
            <p className="mt-0.5">All trademarks, OEM brand logos (Dell, Cisco, Honeywell, HPE, Hikvision, etc.) belong to their respective proprietors.</p>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-teal-400 hover:text-teal-300 border border-slate-800 transition-colors cursor-pointer flex items-center gap-1.5 text-xs"
              title="Back to Top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
