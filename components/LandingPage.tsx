
import React from 'react';
import { ArrowRight, ShieldCheck, Globe, Activity, Network } from 'lucide-react';

const LandingPage: React.FC<{ setActiveTab: (tab: string) => void }> = ({ setActiveTab }) => {
  return (
    <div className="min-h-full flex flex-col relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[var(--col-primary)] opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[var(--col-secondary)] opacity-5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none"></div>

      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center text-center p-8 lg:p-16 z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--col-deep)]/10 text-[var(--col-deep)] text-xs font-bold uppercase tracking-widest mb-6 border border-[var(--col-deep)]/20 animate-in fade-in slide-in-from-top-4 duration-700">
           <Activity size={14} /> Future of Integrative Medicine
        </div>
        
        <h1 className="text-5xl lg:text-7xl font-bold text-[var(--text-main)] mb-6 tracking-tight leading-tight max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
          Unifying Healthcare <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--col-deep)] to-[var(--col-primary)]">Data Intelligence</span>
        </h1>
        
        <p className="text-lg lg:text-xl text-[var(--text-muted)] max-w-2xl mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
          Clinicox bridges the gap between Allopathy, Ayurveda, and Homeopathy. We use AI to standardize, analyze, and visualize patient data for better integrative outcomes.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <button 
            onClick={() => setActiveTab('login')}
            className="px-8 py-4 bg-[var(--col-deep)] text-white rounded-xl font-bold text-lg hover:bg-opacity-90 transition-all shadow-lg hover:shadow-[var(--col-deep)]/30 flex items-center justify-center gap-2 group"
          >
            Access Dashboard <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button 
            onClick={() => setActiveTab('about')}
            className="px-8 py-4 bg-[var(--bg-card)] text-[var(--text-main)] border border-[var(--border-color)] rounded-xl font-bold text-lg hover:bg-[var(--bg-main)] transition-all shadow-sm flex items-center justify-center"
          >
            Learn More
          </button>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8 lg:px-16 max-w-7xl mx-auto w-full z-10">
        {[
          { icon: ShieldCheck, title: "Secure Fusion", desc: "Military-grade encryption for merging multi-system patient records.", color: "var(--col-deep)" },
          { icon: Network, title: "Knowledge Graph", desc: "Visualizing complex relationships between herbs, drugs, and diseases.", color: "var(--col-primary)" },
          { icon: Globe, title: "Global Standards", desc: "Auto-mapping regional terms to WHO Traditional Medicine codes.", color: "var(--col-secondary)" }
        ].map((feature, idx) => (
          <div key={idx} className="bg-[var(--bg-card)]/50 backdrop-blur-md border border-[var(--border-color)] p-6 rounded-2xl shadow-sm hover:shadow-md transition-all group animate-in fade-in zoom-in duration-500" style={{ animationDelay: `${400 + (idx * 100)}ms` }}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110" style={{ backgroundColor: `${feature.color}20`, color: feature.color }}>
              <feature.icon size={24} />
            </div>
            <h3 className="text-lg font-bold text-[var(--text-main)] mb-2">{feature.title}</h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LandingPage;
