
import React, { useState, useEffect, useRef } from 'react';
import { X, ShieldCheck, Activity, Database, Cpu, Share2, HeartPulse, BrainCircuit, Users, Star, ArrowRight } from 'lucide-react';

interface AboutWidgetProps {
  setActiveTab?: (tab: string) => void;
}

const AboutWidget: React.FC<AboutWidgetProps> = ({ setActiveTab }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activePersona, setActivePersona] = useState<'practitioner' | 'researcher' | 'patient'>('practitioner');
  const [expandedMember, setExpandedMember] = useState<number | null>(null);
  
  // 3D Tilt State
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleNavigate = (tab: string) => {
    if (setActiveTab) {
        setIsOpen(false);
        setActiveTab(tab);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate rotation based on cursor distance from center (Max 15deg)
    const rotateX = ((y - centerY) / centerY) * -15;
    const rotateY = ((x - centerX) / centerX) * 15;

    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  const personas = {
    practitioner: {
        title: "Clinical Precision",
        desc: "Upload cases in native terminology. Our AI maps symptoms to ICD-11 & WHO-TM standards instantly, flagging potential drug-herb interactions.",
        icon: Activity,
        color: "var(--col-deep)"
    },
    researcher: {
        title: "Population Analytics",
        desc: "Access aggregated, de-identified datasets. Visualize epidemiological trends across medical systems to discover new integrative protocols.",
        icon: Database,
        color: "var(--col-primary)"
    },
    patient: {
        title: "Health Sovereignty",
        desc: "Own your complete medical narrative. Generate secure QR codes to share your integrative history with any doctor, anywhere.",
        icon: HeartPulse,
        color: "var(--col-secondary)"
    }
  };

  const founders = [
      { name: "Ororsmit Mishra / Dhruba Jyoti Mohapatra", role: "Project Manager" },
      { name: "Abhinab Jena", role: "UI/UX Designer, Backend" },
      { name: "Smruti Shikha Nag", role: "Narrative & Presentation" },
      { name: "Alankrita", role: "Social Media Lead" }
  ];

  return (
    <>
      <style>
        {`
        .uiverse-container {
            perspective: 1000px;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
        }

        .uiverse-card {
          width: 200px;
          height: 200px;
          position: relative;
          background: var(--bg-card);
          border-radius: 50%;
          display: grid;
          place-content: center;
          transition: transform 0.1s ease-out, box-shadow 0.3s ease; /* Snappy tilt, smooth shadow */
          cursor: pointer;
          box-shadow: 0 15px 35px -10px rgba(0,0,0,0.1);
          transform-style: preserve-3d; /* Essential for 3D depth of children */
        }

        .uiverse-card:hover {
            box-shadow: 0 30px 60px -15px rgba(0,0,0,0.2);
        }

        /* Dynamic Floating Particles */
        .particle {
            position: absolute;
            width: 4px;
            height: 4px;
            background: var(--col-primary);
            border-radius: 50%;
            opacity: 0;
            pointer-events: none;
        }
        
        .uiverse-card:hover .particle {
            animation: float-particle 3s infinite linear;
        }
        
        .particle:nth-child(1) { top: 20%; left: 20%; animation-delay: 0s; }
        .particle:nth-child(2) { top: 80%; left: 70%; animation-delay: 1s; background: var(--col-deep); }
        .particle:nth-child(3) { top: 40%; left: 80%; animation-delay: 2s; background: var(--col-secondary); }

        @keyframes float-particle {
            0% { transform: translateY(0) scale(0); opacity: 0; }
            50% { opacity: 1; }
            100% { transform: translateY(-40px) scale(1); opacity: 0; }
        }

        /* Pulsating Neon Border */
        .uiverse-card .border-ring {
          position: absolute;
          inset: -2px;
          border-radius: 50%;
          background: conic-gradient(
            from 0deg, 
            transparent 0%, 
            var(--col-deep) 15%, 
            var(--col-primary) 50%, 
            transparent 100%
          );
          animation: rotate 6s linear infinite; 
          filter: blur(8px);
          opacity: 0.6;
          transition: all 0.6s ease;
          transform: translateZ(-10px); /* Push back slightly */
        }
        
        .uiverse-card:hover .border-ring {
          animation: rotate 6s linear infinite, pulse-glow 2s ease-in-out infinite alternate;
          opacity: 1;
          inset: -4px;
        }

        @keyframes pulse-glow {
            0% { filter: blur(8px); opacity: 0.8; }
            100% { filter: blur(12px); opacity: 1; box-shadow: 0 0 20px var(--col-primary); }
        }

        .uiverse-card .content {
          position: absolute;
          inset: 4px;
          background: var(--bg-card);
          border-radius: 50%;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          transform: translateZ(20px); /* Lift content forward */
          transform-style: preserve-3d;
        }

        /* Logos - Magnetic Feel */
        .uiverse-logo-main {
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94); /* Magnetic easing */
            transform: translateZ(30px);
        }
        
        .uiverse-logo-second {
            position: absolute;
            width: 150px;
            opacity: 0.08;
            fill: var(--col-primary);
            animation: spin-slow 25s linear infinite;
            pointer-events: none;
            transform: translateZ(10px);
        }

        .uiverse-card:hover .uiverse-logo-main {
            transform: scale(0.65) translateY(-30px) translateZ(40px); /* Higher lift on hover */
            opacity: 0.15;
        }

        /* Reveal Text on Hover */
        .uiverse-reveal-text {
            position: absolute;
            bottom: 0;
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transform: translateY(20px) translateZ(30px);
            transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
            background: rgba(255,255,255,0.02);
            backdrop-filter: blur(6px);
            text-align: center;
            padding: 15px;
            z-index: 20;
        }

        .uiverse-card:hover .uiverse-reveal-text {
            opacity: 1;
            transform: translateY(0) translateZ(30px);
        }

        .uiverse-trail {
            position: absolute;
            width: 100%;
            height: 100%;
            border-radius: 50%;
            border: 1px solid transparent;
            border-top-color: var(--col-primary);
            animation: spin-reverse 8s linear infinite; 
            opacity: 0.2;
            transform: translateZ(5px);
        }

        @keyframes rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        `}
      </style>

      {/* Widget Card */}
      <div className="uiverse-container" onClick={() => setIsOpen(true)}>
        <div 
            className="uiverse-card group" 
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ 
                transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` 
            }}
        >
            <div className="border-ring"></div>
            <div className="uiverse-trail"></div>
            
            {/* Dynamic Particles */}
            <div className="particle"></div>
            <div className="particle"></div>
            <div className="particle"></div>
            
            <div className="content">
                {/* Background Rotating Element */}
                <svg className="uiverse-logo-second" viewBox="0 0 100 100">
                    <path d="M50 0 L100 50 L50 100 L0 50 Z" />
                </svg>

                {/* Main Logo (CX) */}
                <div className="uiverse-logo-main">
                   <svg viewBox="0 0 100 100" className="w-20 h-20 fill-[var(--col-deep)]">
                      <text x="50" y="60" textAnchor="middle" fontSize="60" fontWeight="900" fontFamily="Inter, sans-serif">CX</text>
                   </svg>
                </div>

                {/* Reveal Text */}
                <div className="uiverse-reveal-text">
                    <h3 className="text-sm font-bold text-[var(--col-deep)] mb-0.5">Clinicox</h3>
                    <p className="text-[9px] text-[var(--text-muted)] leading-tight mb-2">
                        AI-Powered Integrative Intelligence Network
                    </p>
                    <span className="text-[8px] uppercase font-bold text-[var(--col-primary)] tracking-widest border border-[var(--col-primary)] px-2 py-0.5 rounded-full bg-[var(--col-primary)]/10">
                        Explore
                    </span>
                </div>
            </div>
        </div>
      </div>

      {/* Full Screen Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
            <div className="bg-[var(--bg-card)] w-full max-w-5xl h-[90vh] rounded-3xl overflow-hidden shadow-2xl relative flex flex-col md:flex-row animate-in zoom-in-95 duration-500 border border-[var(--col-deep)]/20 z-[101]">
                
                {/* Close Button */}
                <button 
                    onClick={(e) => { e.stopPropagation(); setIsOpen(false); }}
                    className="absolute top-4 right-4 z-[102] p-2 bg-[var(--bg-card)] rounded-full text-[var(--text-muted)] hover:text-[var(--col-deep)] hover:rotate-90 transition-all shadow-md border border-[var(--border-color)]"
                >
                    <X size={24} />
                </button>

                {/* Left Side: Brand Visuals */}
                <div className="w-full md:w-1/3 bg-gradient-to-br from-[var(--col-deep)] to-teal-900 p-8 text-white flex flex-col justify-between relative overflow-hidden shrink-0">
                    <div className="absolute inset-0 opacity-10">
                        <svg className="w-full h-full" viewBox="0 0 100 100">
                           <circle cx="100" cy="100" r="50" fill="none" stroke="white" strokeWidth="1" />
                           <circle cx="0" cy="0" r="60" fill="none" stroke="white" strokeWidth="1" />
                           <path d="M0 100 L100 0" stroke="white" strokeWidth="1" />
                        </svg>
                    </div>
                    <div>
                        <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center font-bold text-2xl mb-6 shadow-inner">CX</div>
                        <h2 className="text-3xl font-bold mb-2 tracking-tight">Clinicox<br/>Intelligence</h2>
                        <p className="opacity-80 text-sm leading-relaxed mt-2 border-l-2 border-[var(--col-primary)] pl-3">
                            Decoding the language of life through the lens of artificial intelligence.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 text-sm font-semibold bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                            <BrainCircuit size={18} className="text-[var(--col-primary)]" /> Neural Semantic Mapping
                        </div>
                        <div className="flex items-center gap-3 text-sm font-semibold bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                            <ShieldCheck size={18} className="text-[var(--col-secondary)]" /> Zero-Knowledge Privacy
                        </div>
                    </div>
                </div>

                {/* Right Side: Interactive Content */}
                <div className="w-full md:w-2/3 p-8 md:p-12 overflow-y-auto custom-scrollbar flex flex-col">
                    
                    {/* Architecture Section */}
                    <div className="mb-8 shrink-0">
                         <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--text-muted)] mb-4 flex items-center gap-2">
                             System Architecture
                         </h3>
                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                             <div className="p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] hover:border-[var(--col-primary)] transition-colors group cursor-default">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="p-2 rounded bg-[var(--col-deep)]/10 text-[var(--col-deep)] group-hover:bg-[var(--col-deep)] group-hover:text-white transition-colors">
                                        <Cpu size={18} />
                                    </div>
                                    <h4 className="font-bold text-sm text-[var(--text-main)]">Clinicox AI Engine</h4>
                                </div>
                                <p className="text-xs text-[var(--text-muted)]">Real-time NLP for multilingual medical term standardization.</p>
                             </div>
                             
                             <div className="p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] hover:border-[var(--col-secondary)] transition-colors group cursor-default">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="p-2 rounded bg-[var(--col-secondary)]/10 text-[var(--col-secondary)] group-hover:bg-[var(--col-secondary)] group-hover:text-white transition-colors">
                                        <Share2 size={18} />
                                    </div>
                                    <h4 className="font-bold text-sm text-[var(--text-main)]">Knowledge Graph</h4>
                                </div>
                                <p className="text-xs text-[var(--text-muted)]">Vector-based relationship mapping across medical systems.</p>
                             </div>
                         </div>
                    </div>

                    {/* Founders Network (Enhanced) */}
                    <div className="mb-8 shrink-0">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--text-muted)] mb-4 flex items-center gap-2">
                             The Architects <Star size={12} className="text-[var(--col-warm)]" />
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {founders.map((member, idx) => (
                                <div 
                                    key={idx} 
                                    onClick={() => setExpandedMember(expandedMember === idx ? null : idx)}
                                    className={`group relative flex items-center gap-3 p-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)]/50 hover:bg-[var(--bg-card)] transition-all duration-500 ease-out overflow-hidden hover:shadow-lg hover:border-[var(--col-primary)]/30 cursor-pointer ${expandedMember === idx ? 'bg-[var(--bg-card)] shadow-lg border-[var(--col-primary)]/30' : ''}`}
                                >
                                    {/* Animated Background Gradient */}
                                    <div className={`absolute inset-0 bg-gradient-to-r from-[var(--col-primary)]/10 via-[var(--col-deep)]/5 to-transparent transition-opacity duration-500 transform ${expandedMember === idx ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[-100%] group-hover:opacity-100 group-hover:translate-x-0'}`}></div>
                                    
                                    {/* Avatar with Glow */}
                                    <div className={`relative z-10 w-10 h-10 rounded-full bg-gradient-to-br from-[var(--col-primary)] to-[var(--col-deep)] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-md transition-all duration-300 ${expandedMember === idx ? 'scale-110 rotate-12' : 'group-hover:scale-110 group-hover:rotate-12'}`}>
                                        {member.name.charAt(0)}
                                        <div className={`absolute inset-0 rounded-full bg-white transition-opacity ${expandedMember === idx ? 'opacity-20 animate-pulse' : 'opacity-0 group-hover:opacity-20'}`}></div>
                                    </div>
                                    
                                    {/* Text Content */}
                                    <div className="relative z-10 flex-1 min-w-0 flex flex-col justify-center">
                                         {/* Name: Truncate by default, expand/scroll on hover or click */}
                                        <div className={`relative overflow-hidden transition-all duration-300 ${expandedMember === idx ? 'h-auto z-20' : 'h-5 group-hover:h-auto group-hover:z-20'}`}>
                                            <p className={`text-xs font-bold text-[var(--text-main)] transition-all ${expandedMember === idx ? 'whitespace-normal text-clip' : 'truncate group-hover:whitespace-normal group-hover:text-clip'}`}>
                                                {member.name}
                                            </p>
                                        </div>
                                        <p className={`text-[10px] text-[var(--text-muted)] font-medium transition-colors delay-75 ${expandedMember === idx ? 'text-[var(--col-deep)]' : 'group-hover:text-[var(--col-deep)]'}`}>
                                            {member.role}
                                        </p>
                                    </div>

                                    {/* Decorative Icon appearing on hover/expand */}
                                    <div className={`relative z-10 transition-opacity duration-300 transform ${expandedMember === idx ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0'}`}>
                                        <Users size={14} className="text-[var(--col-primary)]" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Interactive Persona Tabs */}
                    <div className="flex-1 shrink-0">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--text-muted)] mb-4">
                             Experience The Network
                        </h3>
                        
                        {/* Tabs */}
                        <div className="flex gap-2 mb-6 p-1 bg-[var(--bg-main)] rounded-xl border border-[var(--border-color)] overflow-x-auto">
                            {(Object.keys(personas) as Array<keyof typeof personas>).map((key) => (
                                <button
                                    key={key}
                                    onClick={() => setActivePersona(key)}
                                    className={`flex-1 py-2 px-4 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                                        activePersona === key 
                                        ? 'bg-[var(--bg-card)] text-[var(--text-main)] shadow-sm' 
                                        : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                                    }`}
                                >
                                    {key.charAt(0).toUpperCase() + key.slice(1)}
                                </button>
                            ))}
                        </div>

                        {/* Dynamic Content */}
                        <div className="bg-[var(--bg-input)] rounded-2xl p-6 border border-[var(--border-color)] relative overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300" key={activePersona}>
                            <div className="absolute top-0 right-0 w-32 h-32 bg-current opacity-5 rounded-full blur-3xl translate-x-10 -translate-y-10" style={{ color: personas[activePersona].color }}></div>
                            
                            <div className="flex items-start gap-4 relative z-10">
                                <div 
                                    className="w-12 h-12 rounded-xl flex items-center justify-center shadow-sm shrink-0 transition-colors duration-500"
                                    style={{ backgroundColor: personas[activePersona].color, color: 'var(--bg-card)' }}
                                >
                                    {React.createElement(personas[activePersona].icon, { size: 24 })}
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-[var(--text-main)] mb-2">
                                        {personas[activePersona].title}
                                    </h4>
                                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                                        {personas[activePersona].desc}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer Status Bar */}
                    <div className="mt-8 pt-4 border-t border-[var(--border-color)] flex justify-between items-center text-[10px] text-[var(--text-muted)] shrink-0">
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            SYSTEM OPERATIONAL
                        </div>
                        <div className="font-mono opacity-50">
                            VER: 2.4.0-BETA
                        </div>
                    </div>
                </div>

            </div>
        </div>
      )}
    </>
  );
};

export default AboutWidget;
