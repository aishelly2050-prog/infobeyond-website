import React, { useState, useEffect } from 'react';
import { COMPANY_DETAILS } from '../data/companyData';
import { 
  Phone, 
  Menu, 
  X, 
  ChevronRight, 
  ShieldCheck, 
  Network, 
  GraduationCap, 
  Server, 
  Headset, 
  FileText,
  Building
} from 'lucide-react';

interface NavbarProps {
  onOpenQuoteModal: (initialInterest?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuoteModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Determine active section for nav highlight
      const sections = ['home', 'about', 'solutions', 'university-erp', 'oem-partners', 'sectors', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Solutions', href: '#solutions', id: 'solutions' },
    { name: 'University ERP', href: '#university-erp', id: 'university-erp' },
    { name: 'OEM Partners', href: '#oem-partners', id: 'oem-partners' },
    { name: 'Sectors', href: '#sectors', id: 'sectors' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Announcement / Quick Contact Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs border-b border-slate-800 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-200">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Multi-OEM Systems Integrator • Ghaziabad, Delhi NCR
            </span>
            <span className="hidden md:inline-block text-slate-600">|</span>
            <span className="hidden md:inline-flex items-center gap-1 text-slate-400">
              <Building className="w-3.5 h-3.5 text-teal-400" />
              Pan-India Enterprise & Campus Deployment
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <a 
              href={`tel:${COMPANY_DETAILS.phoneRaw}`} 
              className="inline-flex items-center gap-1.5 font-semibold text-teal-400 hover:text-teal-300 transition-colors"
              title="Direct Engineering Desk"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{COMPANY_DETAILS.phone}</span>
            </a>
            <span className="text-slate-700">|</span>
            <span className="text-slate-400 hidden lg:inline">Mon–Sat: 9 AM–5 PM IST</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header 
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-slate-950/80 backdrop-blur-md py-3' 
            : 'bg-slate-950/40 backdrop-blur-sm py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center bg-slate-900/60 backdrop-blur-md border border-slate-800 p-3 sm:p-4 rounded-2xl">
            
            {/* Logo */}
            <a 
              href="#home" 
              onClick={(e) => handleNavClick(e, '#home')} 
              className="flex items-center gap-3 group focus:outline-none"
              id="navbar-logo"
            >
              <div className="w-9 h-9 bg-teal-500 rounded-xl flex items-center justify-center font-extrabold text-slate-950 text-base shadow-sm group-hover:bg-teal-400 group-hover:scale-105 transition-all">
                IB
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-lg md:text-xl text-white tracking-tight leading-none group-hover:text-teal-400 transition-colors">
                    Infobeyond <span className="text-teal-400">Technologies</span>
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">
                  Pvt Ltd (IBTPL)
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`transition-colors ${
                      isActive
                        ? 'text-teal-400 font-semibold'
                        : 'hover:text-teal-400 text-slate-300'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>

            {/* Right Action CTA */}
            <div className="hidden sm:flex items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenQuoteModal()}
                className="bg-teal-500 text-slate-950 px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-teal-400 active:scale-95 transition-all shadow-md shadow-teal-500/20 cursor-pointer flex items-center gap-2"
                id="navbar-get-quote-btn"
              >
                <FileText className="w-4 h-4" />
                <span>Get a Quote</span>
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex md:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none cursor-pointer border border-slate-800"
                aria-label="Toggle navigation menu"
                id="mobile-menu-toggle-btn"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden max-w-7xl mx-auto px-4 sm:px-6 mt-2 animate-in slide-in-from-top-2 duration-200">
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-3 shadow-xl backdrop-blur-md">
              <div className="grid grid-cols-1 gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`px-3 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between ${
                      activeSection === link.id
                        ? 'bg-teal-500/10 text-teal-400 font-semibold'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-slate-500" />
                  </a>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-800 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenQuoteModal();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-3 rounded-xl shadow-md cursor-pointer text-sm"
                >
                  <FileText className="w-4 h-4" />
                  <span>Request Custom Quotation</span>
                </button>

                <a
                  href={`tel:${COMPANY_DETAILS.phoneRaw}`}
                  className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-teal-400 font-medium py-2.5 rounded-xl text-sm border border-slate-700"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {COMPANY_DETAILS.phone}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
