
import React, { useEffect, useState, useRef } from 'react';
import AboutWidget from './AboutWidget';
import { GitMerge, Network, Lightbulb, Dna, CheckCircle2, Circle, Clock, TrendingUp, BrainCircuit } from 'lucide-react';

// --- Components ---

// 0. Reveal Helper
const RevealOnScroll: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            // Update state based on intersection status to trigger animation every time
            setIsVisible(entry.isIntersecting);
        }, { threshold: 0.1 });

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} className={`${className} transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {children}
        </div>
    );
};

// 1. Live Counter Component
const CountUp = ({ end, duration = 2000, suffix = '', live = false }: { end: number, duration?: number, suffix?: string, live?: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));
      
      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else if (live) {
        startLiveUpdates(end);
      }
    };
    
    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [end, duration, live]);

  const startLiveUpdates = (baseVal: number) => {
     let current = baseVal;
     const interval = setInterval(() => {
        if (Math.random() > 0.6) {
            current += 1;
            setCount(current);
        }
     }, 2000);
     return () => clearInterval(interval);
  };

  return <span>{count.toLocaleString()}{suffix}</span>;
};

// 2. Fusion Reactor Visualization
const FusionReactor = () => {
    return (
        <div className="py-24 bg-[var(--bg-main)] overflow-hidden relative border-y border-[var(--border-color)]">
             <style>
                {`
                @keyframes blob {
                    0% { transform: translate(0px, 0px) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.1); }
                    66% { transform: translate(-20px, 20px) scale(0.9); }
                    100% { transform: translate(0px, 0px) scale(1); }
                }
                .animate-blob { animation: blob 7s infinite; }
                .animation-delay-2000 { animation-delay: 2s; }
                .animation-delay-4000 { animation-delay: 4s; }
                `}
             </style>
             
             {/* Background Diagonal Slash */}
             <div className="absolute inset-0 bg-[var(--col-deep)]/5 -skew-y-3 transform origin-top-left scale-110 pointer-events-none"></div>
             
             <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16">
                <div className="flex-1 space-y-8">
                    <div>
                        <span className="text-[var(--col-primary)] font-bold tracking-widest text-xs uppercase mb-2 block">The Core Engine</span>
                        <h3 className="text-4xl font-bold text-[var(--text-main)] mb-4">Semantic Data Fusion</h3>
                        <p className="text-[var(--text-muted)] text-lg leading-relaxed">
                            Traditional Electronic Health Records (EHRs) act as silos. Clinicox acts as a <span className="text-[var(--text-main)] font-bold">universal translator</span>. 
                            We don't just store data; we map the *intent* of a Homeopathic remedy into the *biochemical language* of Allopathy, creating a unified ontology for true cross-disciplinary research.
                        </p>
                    </div>
                    
                    <ul className="space-y-4">
                        {[
                            { label: "Ontology Mapping", desc: "Ayurvedic 'Doshas' mapped to physiological metabolic states using Vector embeddings." },
                            { label: "Temporal Alignment", desc: "Chronological tracking of concurrent treatments across different modalities." },
                            { label: "Conflict Detection", desc: "AI instantly flags contraindications between herbs and synthetic drugs." }
                        ].map((item, idx) => (
                            <li key={idx} className="flex gap-4 items-start group p-4 rounded-xl hover:bg-[var(--bg-card)] transition-colors border border-transparent hover:border-[var(--border-color)]">
                                <div className="mt-1 p-2 rounded-lg bg-[var(--col-primary)]/10 text-[var(--col-primary)] group-hover:bg-[var(--col-primary)] group-hover:text-[var(--sidebar-bg)] transition-colors">
                                    <GitMerge size={18} /> 
                                </div>
                                <div>
                                    <h4 className="font-bold text-[var(--text-main)] text-base">{item.label}</h4>
                                    <p className="text-sm text-[var(--text-muted)] mt-1">{item.desc}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                
                {/* The Reactor Animation */}
                <div className="flex-1 flex justify-center items-center relative min-h-[400px] w-full">
                     <div className="relative w-80 h-80">
                         {/* Blobs representing systems */}
                         <div className="absolute top-0 left-1/4 w-48 h-48 bg-[var(--col-deep)] rounded-full mix-blend-multiply filter blur-2xl opacity-60 animate-blob"></div>
                         <div className="absolute top-0 right-1/4 w-48 h-48 bg-[var(--col-primary)] rounded-full mix-blend-multiply filter blur-2xl opacity-60 animate-blob animation-delay-2000"></div>
                         <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-[var(--col-secondary)] rounded-full mix-blend-multiply filter blur-2xl opacity-60 animate-blob animation-delay-4000"></div>
                         
                         {/* Core Interaction */}
                         <div className="absolute inset-0 flex items-center justify-center">
                             <div className="w-32 h-32 bg-[var(--bg-card)]/80 backdrop-blur-xl rounded-full shadow-2xl flex items-center justify-center border border-white/20 z-20 relative">
                                 <Network size={48} className="text-[var(--text-main)]" />
                                 
                                 {/* Orbiting Particles */}
                                 <div className="absolute inset-0 rounded-full border border-[var(--col-primary)]/30 animate-[spin_10s_linear_infinite]"></div>
                                 <div className="absolute inset-2 rounded-full border border-[var(--col-deep)]/30 animate-[spin_15s_linear_infinite_reverse]"></div>
                                 
                                 {/* Floating Label */}
                                 <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 bg-[var(--bg-card)] px-4 py-1 rounded-full border border-[var(--border-color)] shadow-sm whitespace-nowrap">
                                     <span className="text-xs font-bold text-[var(--text-main)] flex items-center gap-2">
                                         <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                         AI Fusion Active
                                     </span>
                                 </div>
                             </div>
                         </div>
                     </div>
                </div>
             </div>
        </div>
    )
}

// 3. Roadmap Component
const Roadmap = () => {
    const steps = [
        { 
            year: "2023", 
            title: "Inception", 
            desc: "Prototype developed at Hackathon. Core mapping engine mapped first 1,000 Ayurvedic terms.", 
            status: "completed",
            icon: CheckCircle2,
            color: "text-green-500",
            bg: "bg-green-500"
        },
        { 
            year: "2025", 
            title: "Beta Launch", 
            desc: "Live deployment with 5 partner clinics. Standardization accuracy reaches 92%.", 
            status: "current",
            icon: TrendingUp,
            color: "text-[var(--col-deep)]",
            bg: "bg-[var(--col-deep)]"
        },
        { 
            year: "2026", 
            title: "Global Network", 
            desc: "Public API release for researchers. Integration with major hospital EHR systems.", 
            status: "future",
            icon: Network,
            color: "text-[var(--col-primary)]",
            bg: "bg-[var(--col-primary)]"
        },
        { 
            year: "2027", 
            title: "Predictive Era", 
            desc: "AI model begins predicting outbreak patterns based on cross-system data signals.", 
            status: "future",
            icon: BrainCircuit, // Using BrainCircuit instead of Dna for variety, imported via lucide already or default fallback
            color: "text-purple-500",
            bg: "bg-purple-500"
        }
    ];

    return (
        <div className="py-24 bg-[var(--bg-main)] relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,var(--col-primary-dim)_0%,transparent_60%)] opacity-30 pointer-events-none"></div>

            <div className="max-w-5xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h3 className="text-4xl font-bold text-[var(--text-main)] tracking-tight">The Path Forward</h3>
                    <p className="text-[var(--text-muted)] mt-4 max-w-2xl mx-auto">From a hackathon prototype to a global predictive health engine.</p>
                </div>
                
                <div className="relative">
                    {/* Glowing Vertical Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 md:-ml-0.5 bg-gradient-to-b from-[var(--bg-main)] via-[var(--col-primary)] to-[var(--bg-main)] opacity-30"></div>
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px md:-ml-px bg-gradient-to-b from-transparent via-[var(--col-deep)] to-transparent"></div>

                    <div className="space-y-24 md:space-y-0">
                        {steps.map((step, idx) => (
                            <RevealOnScroll key={idx} className={`flex flex-col md:flex-row gap-8 items-center relative ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''} md:h-48`}>
                                {/* Content Card */}
                                <div className="flex-1 ml-20 md:ml-0 md:w-1/2 group">
                                    <div className={`
                                        p-6 rounded-2xl bg-[var(--bg-card)]/80 backdrop-blur-md border border-[var(--border-color)] 
                                        shadow-lg hover:shadow-[var(--col-primary)]/20 transition-all duration-300 transform group-hover:-translate-y-1 relative overflow-hidden
                                        ${idx % 2 === 0 
                                            ? 'md:text-left md:-translate-x-8 md:pl-16' 
                                            : 'md:text-right md:translate-x-8 md:pr-16'
                                        }
                                    `}>
                                        {/* Hover Glow Effect */}
                                        <div className="absolute inset-0 bg-gradient-to-r from-[var(--col-primary)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                                        
                                        <div className={`flex flex-col ${idx % 2 === 0 ? 'md:items-start' : 'md:items-end'}`}>
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-3 border ${
                                                step.status === 'completed' ? 'bg-green-500/10 text-green-600 border-green-500/20' :
                                                step.status === 'current' ? 'bg-[var(--col-deep)]/10 text-[var(--col-deep)] border-[var(--col-deep)]/20' :
                                                'bg-[var(--text-muted)]/10 text-[var(--text-muted)] border-[var(--text-muted)]/20'
                                            }`}>
                                                {step.status === 'current' && <span className="w-1.5 h-1.5 rounded-full bg-[var(--col-deep)] animate-pulse"></span>}
                                                {step.status}
                                            </span>
                                            
                                            <h4 className="text-2xl font-bold text-[var(--text-main)] mb-2 flex items-center gap-3">
                                                {idx % 2 !== 0 && <span className="text-[var(--text-muted)] font-mono text-lg opacity-50">{step.year}</span>}
                                                {step.title}
                                                {idx % 2 === 0 && <span className="text-[var(--text-muted)] font-mono text-lg opacity-50">{step.year}</span>}
                                            </h4>
                                            
                                            <p className="text-[var(--text-muted)] text-sm leading-relaxed max-w-sm">
                                                {step.desc}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Center Node */}
                                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-10">
                                    <div className={`w-12 h-12 rounded-full border-4 border-[var(--bg-main)] shadow-xl flex items-center justify-center relative ${step.bg} text-white transition-transform duration-500 hover:scale-110`}>
                                        <step.icon size={20} />
                                        
                                        {/* Pulse Effect for current */}
                                        {step.status === 'current' && (
                                            <>
                                                <div className="absolute inset-0 rounded-full bg-inherit animate-ping opacity-30"></div>
                                                <div className="absolute -inset-2 rounded-full border border-[var(--col-deep)] opacity-20 animate-[spin_4s_linear_infinite]"></div>
                                            </>
                                        )}
                                    </div>
                                </div>
                                
                                {/* Spacer */}
                                <div className="hidden md:block flex-1"></div>
                            </RevealOnScroll>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

const About: React.FC<{ setActiveTab?: (tab: string) => void }> = ({ setActiveTab }) => {
  return (
    <div className="min-h-full flex flex-col relative overflow-hidden bg-[var(--bg-main)]">
      
      {/* 1. Parallax DNA Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
         <div className="absolute top-0 -left-20 w-[400px] h-full opacity-10 text-[var(--col-deep)] animate-float" style={{ animationDuration: '8s' }}>
            <Dna size={800} strokeWidth={0.5} />
         </div>
         <div className="absolute top-1/4 right-1/4 w-4 h-4 bg-[var(--col-primary)] rounded-full opacity-20 animate-pulse-ring"></div>
      </div>

      {/* 2. Hero Section with Widget */}
      <div className="relative z-10 flex flex-col items-center pt-16 pb-12 px-6">
         <div className="mb-10 text-center animate-in fade-in slide-in-from-top-8 duration-700">
             <span className="inline-block py-1 px-3 rounded-full bg-[var(--col-primary-dim)] text-[var(--col-deep)] text-xs font-bold tracking-widest uppercase mb-4 border border-[var(--col-deep)]/10">
                Pioneering Integrative Health
             </span>
             <h1 className="text-4xl md:text-6xl font-bold text-[var(--text-main)] mb-6 tracking-tight">
                Where Tradition Meets <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--col-deep)] to-[var(--col-primary)]">Technology</span>
             </h1>
             <p className="text-lg text-[var(--text-muted)] max-w-2xl mx-auto leading-relaxed">
                Clinicox isn't just a database. It's a living, breathing intelligence network that decodes centuries of medical wisdom using state-of-the-art AI.
             </p>
         </div>

         {/* Central Interactive Widget */}
         <div className="mb-16 animate-in zoom-in duration-1000">
            <AboutWidget setActiveTab={setActiveTab} />
         </div>
      </div>

      {/* 3. The Fusion Reactor */}
      <FusionReactor />

      {/* 4. Roadmap */}
      <Roadmap />

      {/* 5. Live Stats Counter */}
      <section className="py-16 bg-[var(--col-primary-dim)] border-t border-[var(--border-color)]">
         <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            
            <div className="space-y-2 relative">
               <div className="absolute top-0 right-1/4 w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
               <h3 className="text-4xl md:text-5xl font-bold text-[var(--col-deep)] font-mono">
                  <CountUp end={12500} suffix="" live={true} />
               </h3>
               <p className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">Live Patient Records</p>
            </div>

            <div className="space-y-2">
               <h3 className="text-4xl md:text-5xl font-bold text-[var(--col-primary)] font-mono">
                  <CountUp end={98} suffix="%" />
               </h3>
               <p className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">Mapping Accuracy</p>
            </div>

            <div className="space-y-2">
               <h3 className="text-4xl md:text-5xl font-bold text-[var(--col-secondary)] font-mono">
                  <CountUp end={45} suffix="" />
               </h3>
               <p className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">Countries</p>
            </div>

            <div className="space-y-2">
               <h3 className="text-4xl md:text-5xl font-bold text-[var(--col-warm)] font-mono">
                  <CountUp end={4} suffix="" />
               </h3>
               <p className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">Medical Systems</p>
            </div>

         </div>
      </section>

      {/* 6. Fun Fact Ticker */}
      <div className="bg-[var(--col-deep)] text-white py-3 overflow-hidden">
         <div className="flex gap-16 animate-[scroll_20s_linear_infinite] whitespace-nowrap">
             {[
                 "Ayurveda is over 3,000 years old.",
                 "Homeopathy is used by over 200 million people worldwide.",
                 "WHO estimates 80% of the world uses traditional medicine.",
                 "Clinicox processes data 40x faster than manual coding.",
                 "Integrated care reduces chronic disease costs by up to 20%."
             ].map((fact, idx) => (
                 <div key={idx} className="flex items-center gap-2 text-sm font-medium opacity-90">
                     <Lightbulb size={14} className="text-[var(--col-primary)]" /> {fact}
                 </div>
             ))}
             {/* Duplicate for infinite loop */}
             {[
                 "Ayurveda is over 3,000 years old.",
                 "Homeopathy is used by over 200 million people worldwide.",
                 "WHO estimates 80% of the world uses traditional medicine.",
                 "Clinicox processes data 40x faster than manual coding.",
                 "Integrated care reduces chronic disease costs by up to 20%."
             ].map((fact, idx) => (
                 <div key={`dup-${idx}`} className="flex items-center gap-2 text-sm font-medium opacity-90">
                     <Lightbulb size={14} className="text-[var(--col-primary)]" /> {fact}
                 </div>
             ))}
         </div>
         <style>{`
            @keyframes scroll {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
            }
         `}</style>
      </div>

    </div>
  );
};

export default About;
