import React from 'react';
import { COMPANY_DETAILS } from '../data/companyData';
import { MessageSquare, PhoneCall } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      {/* WhatsApp Floating Button */}
      <a
        href={COMPANY_DETAILS.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 sm:px-4 sm:py-3 rounded-full shadow-xl hover:shadow-2xl transition-all duration-200 hover:scale-105"
        title="Chat on WhatsApp with IBTPL Engineering Desk"
        id="floating-whatsapp-btn"
      >
        <MessageSquare className="w-5 h-5" />
        <span className="hidden sm:inline font-bold text-xs">
          WhatsApp Desk
        </span>
        <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
      </a>
    </div>
  );
};
