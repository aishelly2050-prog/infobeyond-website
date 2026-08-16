import React from 'react';
import { STATS } from '../data/companyData';
import { Award, CheckCircle, Shield, Clock } from 'lucide-react';

export const StatsCounter: React.FC = () => {
  const trustHighlights = [
    {
      icon: Shield,
      title: 'Zero Vendor Lock-In',
      desc: 'Carrier-agnostic & multi-OEM freedom for optimum cost and reliability.'
    },
    {
      icon: Clock,
      title: '4-Hour On-Site SLA',
      desc: 'Rapid field response across Delhi NCR & Western UP with local spare inventory.'
    },
    {
      icon: Award,
      title: 'Certified OEM Engineers',
      desc: 'Trained and certified specialists across Cisco, Dell, Fortinet & Honeywell.'
    },
    {
      icon: CheckCircle,
      title: 'Turnkey Handover',
      desc: 'From CAD design and cable trenching to software rollout and maintenance.'
    }
  ];

  return (
    <section className="bg-slate-950 text-white py-12 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Stats Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((stat, index) => (
            <div 
              key={index} 
              className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 sm:p-7 shadow-lg flex flex-col justify-between hover:border-teal-500/40 transition-colors"
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-teal-400 tracking-tight font-mono">
                {stat.value}
              </div>
              <div className="mt-4">
                <h4 className="text-sm sm:text-base font-bold text-white leading-snug">
                  {stat.label}
                </h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  {stat.subtext}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Secondary Trust Features Bento Row */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trustHighlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx} 
                className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5 flex items-start gap-3.5 hover:bg-slate-900/80 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0 mt-0.5">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-sm text-slate-200">{item.title}</h5>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
