import React, { useState } from 'react';
import { COMPANY_DETAILS } from '../data/companyData';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  MessageSquare, 
  Building, 
  FileText,
  Copy,
  ExternalLink,
  Check
} from 'lucide-react';

interface ContactSectionProps {
  initialInterest?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialInterest }) => {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    interest: initialInterest || 'ELV Systems & Surveillance',
    sector: 'Higher Education',
    timeline: 'Immediate (Within 30 Days)',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (formError) setFormError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // Simple validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setFormError('Please fill in all required fields (Name, Email, Phone, Message).');
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);

    // Simulate submission / Formspree dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 900);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(COMPANY_DETAILS.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleResetForm = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      organization: '',
      email: '',
      phone: '',
      interest: 'ELV Systems & Surveillance',
      sector: 'Higher Education',
      timeline: 'Immediate (Within 30 Days)',
      message: '',
    });
  };

  return (
    <section id="contact" className="py-20 bg-slate-950 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-teal-400 text-xs font-mono font-bold uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5 text-teal-400" />
            <span>Connect with our Solution Desk</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Let’s Build Your Next-Generation IT & ELV Backbone
          </h2>
          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            Reach out for turnkey project quotes, tender BOQ sizing, campus ERP walkthroughs, or urgent infrastructure maintenance across Delhi NCR and India.
          </p>
        </div>

        {/* 2-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Office Details, Quick Channels & Google Map */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Contact Cards */}
            <div className="bg-slate-900/80 rounded-3xl p-7 sm:p-8 shadow-2xl border border-slate-800 space-y-6">
              <h3 className="font-bold text-lg text-white pb-4 border-b border-slate-800 flex items-center gap-2">
                <Building className="w-5 h-5 text-teal-400" />
                <span>Corporate & Engineering Desk</span>
              </h3>

              {/* Address */}
              <div className="flex items-start gap-3.5 text-xs sm:text-sm">
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700/60 text-teal-400 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-slate-500 block text-[11px] font-mono uppercase font-bold tracking-wider">Registered Office</span>
                  <p className="text-slate-300 mt-0.5 leading-relaxed font-medium">
                    {COMPANY_DETAILS.address}
                  </p>
                </div>
              </div>

              {/* Direct Phone */}
              <div className="flex items-start justify-between gap-3 text-xs sm:text-sm pt-4 border-t border-slate-800/80">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700/60 text-teal-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[11px] font-mono uppercase font-bold tracking-wider">Phone / Direct Hotline</span>
                    <a 
                      href={`tel:${COMPANY_DETAILS.phoneRaw}`} 
                      className="text-white hover:text-teal-400 font-mono font-bold text-base mt-0.5 block transition-colors"
                    >
                      {COMPANY_DETAILS.phone}
                    </a>
                  </div>
                </div>
                
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="p-2 rounded-xl bg-slate-800 border border-slate-700/60 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer text-xs flex items-center gap-1 shrink-0"
                  title="Copy Phone Number"
                >
                  {copiedPhone ? <Check className="w-3.5 h-3.5 text-teal-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3.5 text-xs sm:text-sm pt-4 border-t border-slate-800/80">
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700/60 text-teal-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-slate-500 block text-[11px] font-mono uppercase font-bold tracking-wider">Electronic Inquiries</span>
                  <a href={`mailto:${COMPANY_DETAILS.email}`} className="text-teal-400 hover:underline font-medium block">
                    {COMPANY_DETAILS.email}
                  </a>
                  <span className="text-slate-500 text-xs">Sales: {COMPANY_DETAILS.salesEmail}</span>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex items-start gap-3.5 text-xs sm:text-sm pt-4 border-t border-slate-800/80">
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700/60 text-teal-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-slate-500 block text-[11px] font-mono uppercase font-bold tracking-wider">Working Hours</span>
                  <p className="text-slate-300 mt-0.5 font-medium">{COMPANY_DETAILS.businessHours}</p>
                  <span className="text-teal-400 text-[11px] block mt-0.5 font-mono">24/7 Managed NOC dispatch for AMC clients</span>
                </div>
              </div>

              {/* WhatsApp Quick Action Button */}
              <div className="pt-2">
                <a
                  href={COMPANY_DETAILS.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl shadow-lg transition-colors text-xs sm:text-sm cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp (+91 9341413753)</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Map / Location Visualizer Bento Box */}
            <div className="rounded-3xl border border-slate-800 overflow-hidden shadow-xl bg-slate-900/80 p-5">
              <div className="flex items-center justify-between mb-3 text-xs">
                <div className="flex items-center gap-2 font-bold text-white">
                  <MapPin className="w-4 h-4 text-teal-400" />
                  <span>Indirapuram, Ghaziabad (Delhi NCR)</span>
                </div>
                <a 
                  href="https://maps.google.com/?q=243+1+Shakti+Khand+Sector+10+Indirapuram+Ghaziabad+UP"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-400 hover:underline flex items-center gap-1 font-semibold"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="w-full h-48 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 relative">
                <iframe
                  title="IBTPL Ghaziabad Office Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14006.748641926618!2d77.3688647!3d28.6439934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf007c0828cfb%3A0x6b6f792e3a13eeec!2sShakti%20Khand%201%2C%20Indirapuram%2C%20Ghaziabad%2C%20Uttar%20Pradesh%20201014!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full opacity-80 hover:opacity-100 transition-all duration-300 invert-[0.85] hue-rotate-180"
                />
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Proposal / Contact Form Bento Box */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-7 sm:p-9 shadow-2xl">
              
              {isSubmitted ? (
                <div className="text-center py-10 space-y-4 animate-in fade-in">
                  <div className="w-16 h-16 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-teal-400 flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    Thank You! Inquiry Received
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Our solution architects have received your request for <strong>{formData.interest}</strong>. We will review your requirements and reach out to <strong>{formData.email}</strong> or <strong>{formData.phone}</strong> within 24 business hours.
                  </p>

                  <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 max-w-md mx-auto text-left text-xs space-y-2.5 text-slate-300">
                    <div className="font-mono font-bold text-teal-400 border-b border-slate-800 pb-2">Inquiry Receipt Summary:</div>
                    <div><strong className="text-slate-400">Contact:</strong> {formData.name} ({formData.organization || 'Individual'})</div>
                    <div><strong className="text-slate-400">Solution Focus:</strong> {formData.interest}</div>
                    <div><strong className="text-slate-400">Target Sector:</strong> {formData.sector}</div>
                    <div><strong className="text-slate-400">Timeline:</strong> {formData.timeline}</div>
                  </div>

                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-2.5 rounded-xl text-xs cursor-pointer transition-colors border border-slate-700"
                    >
                      Submit Another Requirement
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" id="contact-form">
                  <div className="border-b border-slate-800 pb-4">
                    <h3 className="text-xl font-bold text-white">
                      Request a Formal Proposal / Tender BOQ
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Fill out the details below and our Ghaziabad engineering desk will prepare an itemized quote.
                    </p>
                  </div>

                  {formError && (
                    <div className="p-3.5 rounded-xl bg-red-950/50 border border-red-800/80 text-red-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {/* 2-Column Name & Organization */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5">
                        Full Name <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Dr. Rajesh Kumar"
                        className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5">
                        Institution / Company Name
                      </label>
                      <input
                        type="text"
                        name="organization"
                        value={formData.organization}
                        onChange={handleChange}
                        placeholder="e.g. SRM University / ABC Corp"
                        className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all"
                      />
                    </div>
                  </div>

                  {/* 2-Column Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5">
                        Official Email <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@institution.edu.in"
                        className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5">
                        Phone Number <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all"
                      />
                    </div>
                  </div>

                  {/* 2-Column Dropdowns: Interest & Sector */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5">
                        Primary Solution Interest <span className="text-rose-400">*</span>
                      </label>
                      <select
                        name="interest"
                        value={formData.interest}
                        onChange={handleChange}
                        className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all"
                      >
                        <option value="ELV Systems & Surveillance">ELV Systems (CCTV, Access Control, Fire Alarm)</option>
                        <option value="WAN & Leased Lines">WAN Connectivity & SD-WAN</option>
                        <option value="University Management ERP">University Management ERP (Campus360)</option>
                        <option value="Enterprise Software">Enterprise Software & Cloud Migration</option>
                        <option value="IT Infrastructure & Servers">Compute Servers, Racks & Storage</option>
                        <option value="Consulting & Managed AMC">IT Infrastructure Audit / 24x7 AMC</option>
                        <option value="Other Turnkey Integration">Other Multi-OEM Solution</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5">
                        Sector / Vertical
                      </label>
                      <select
                        name="sector"
                        value={formData.sector}
                        onChange={handleChange}
                        className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all"
                      >
                        <option value="Higher Education">Higher Education & Universities</option>
                        <option value="Corporate Enterprise">Corporate Enterprise</option>
                        <option value="Public Sector / PSU">Public Sector & Government</option>
                        <option value="Healthcare & Hospitals">Healthcare & Hospital Network</option>
                        <option value="Commercial Real Estate">Commercial Real Estate / Manufacturing</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Project Timeline */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5">
                      Estimated Project Timeline
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        'Immediate (< 30 Days)',
                        'Next Quarter (1–3 Mos)',
                        'Budgetary / Future'
                      ].map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setFormData({ ...formData, timeline: time })}
                          className={`py-2 px-2 rounded-xl text-xs font-semibold border text-center transition-all cursor-pointer ${
                            formData.timeline === time
                              ? 'bg-teal-500 text-slate-950 font-bold border-teal-500'
                              : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message / Scope Description */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5">
                      Project Details / Scope of Work <span className="text-rose-400">*</span>
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please describe your requirements (e.g., number of CCTV cameras, leased line bandwidth required, number of students for ERP, server configurations, or site location)..."
                      className="w-full bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-3.5 rounded-xl shadow-lg shadow-teal-500/20 text-sm transition-all duration-150 cursor-pointer disabled:opacity-60"
                      id="contact-submit-btn"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                          <span>Transmitting to Engineering Desk...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Request for Proposal</span>
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-center text-slate-500 mt-2 font-mono">
                      🔒 Your details remain confidential and are strictly used to prepare your technical proposal.
                    </p>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
