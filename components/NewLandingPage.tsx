
import React, { useEffect, useState, useRef } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import HologramBackground from "./HologramBackground";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ShieldCheck, Network, BrainCircuit, Activity, Globe, Zap, ArrowRight, BookOpen, Stethoscope, User, Database, Microscope, Search, GitMerge } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface NewLandingPageProps {
  setActiveTab: (tab: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

// Reusable Scroll Reveal Component
const Reveal = ({ children, className = "", delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // We target the specific overflow container defined in App.tsx
    const scroller = document.getElementById("public-scroll-container") || window;

    const ctx = gsap.context(() => {
        // Set initial state to avoid flash
        gsap.set(ref.current, { y: 50, opacity: 0 });

        gsap.to(ref.current, {
            y: 0,
            opacity: 1,
            duration: 1,
            delay: delay,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ref.current,
                scroller: scroller,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        });
    }, ref);

    return () => ctx.revert();
  }, [delay]);

  return <div ref={ref} className={className}>{children}</div>;
};

// Interactive Component: The Translation Engine
const TranslationEngineDemo = () => {
    const [activeState, setActiveState] = useState<'traditional' | 'processing' | 'modern'>('traditional');
    
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveState(prev => prev === 'traditional' ? 'processing' : prev === 'processing' ? 'modern' : 'traditional');
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const data = {
        traditional: {
            title: "Traditional Input",
            term: "Ashwagandha (Withania Somnifera)",
            context: "Rasayana (Rejuvenation), Vata Balancing",
            icon: BookOpen,
            color: "text-[var(--col-warm)]",
            bg: "bg-[var(--col-warm)]"
        },
        modern: {
            title: "Modern Output",
            term: "Adaptogenic Anxiolytic",
            context: "Modulates HPA axis, reduces Cortisol levels",
            icon: Microscope,
            color: "text-[var(--col-secondary)]",
            bg: "bg-[var(--col-secondary)]"
        }
    };

    return (
        <Reveal className="w-full max-w-4xl mx-auto my-20 p-1 rounded-3xl bg-gradient-to-br from-[var(--border-color)] via-[var(--bg-card)] to-[var(--border-color)] shadow-2xl">
            <div className="bg-[var(--bg-main)] rounded-[22px] p-8 md:p-12 relative overflow-hidden">
                {/* Background Grid */}
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(var(--text-main) 1px, transparent 1px), linear-gradient(90deg, var(--text-main) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                
                <div className="relative z-10 text-center mb-10">
                    <span className="text-xs font-bold uppercase tracking-widest text-[var(--col-primary)] mb-2 block">The Core Technology</span>
                    <h2 className="text-3xl font-bold text-[var(--text-main)]">Semantic Bridge Engine</h2>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-4 relative">
                    
                    {/* Left Card: Traditional */}
                    <div className={`flex-1 w-full p-6 rounded-2xl border transition-all duration-500 ${activeState === 'traditional' ? 'bg-[var(--bg-card)] border-[var(--col-warm)] shadow-lg scale-105' : 'bg-[var(--bg-card)]/50 border-[var(--border-color)] opacity-60'}`}>
                        <div className={`w-12 h-12 rounded-full ${data.traditional.bg}/20 ${data.traditional.color} flex items-center justify-center mb-4`}>
                            <data.traditional.icon size={24} />
                        </div>
                        <h3 className="text-sm font-bold uppercase text-[var(--text-muted)] mb-1">{data.traditional.title}</h3>
                        <p className="text-xl font-bold text-[var(--text-main)] mb-2">{data.traditional.term}</p>
                        <p className="text-sm text-[var(--text-muted)] font-mono">{data.traditional.context}</p>
                    </div>

                    {/* Center: Processing Node */}
                    <div className="relative flex flex-col items-center justify-center w-32 h-32 shrink-0">
                         {/* Connecting Lines */}
                         <div className="absolute top-1/2 left-0 w-full h-0.5 bg-[var(--border-color)] -z-10"></div>
                         
                         {/* AI Node */}
                         <div className={`w-16 h-16 rounded-full bg-[var(--bg-main)] border-2 flex items-center justify-center z-10 transition-all duration-300 ${activeState === 'processing' ? 'border-[var(--col-primary)] shadow-[0_0_30px_var(--col-primary)] scale-110' : 'border-[var(--border-color)]'}`}>
                             <GitMerge size={24} className={`transition-colors ${activeState === 'processing' ? 'text-[var(--col-primary)]' : 'text-[var(--text-muted)]'}`} />
                         </div>
                         
                         {/* Loading State Text */}
                         <div className={`absolute -bottom-8 whitespace-nowrap text-xs font-mono font-bold text-[var(--col-primary)] transition-opacity ${activeState === 'processing' ? 'opacity-100' : 'opacity-0'}`}>
                             ANALYZING & MAPPING...
                         </div>
                    </div>

                    {/* Right Card: Modern */}
                     <div className={`flex-1 w-full p-6 rounded-2xl border transition-all duration-500 ${activeState === 'modern' ? 'bg-[var(--bg-card)] border-[var(--col-secondary)] shadow-lg scale-105' : 'bg-[var(--bg-card)]/50 border-[var(--border-color)] opacity-60'}`}>
                        <div className={`w-12 h-12 rounded-full ${data.modern.bg}/20 ${data.modern.color} flex items-center justify-center mb-4`}>
                            <data.modern.icon size={24} />
                        </div>
                        <h3 className="text-sm font-bold uppercase text-[var(--text-muted)] mb-1">{data.modern.title}</h3>
                        <p className="text-xl font-bold text-[var(--text-main)] mb-2">{data.modern.term}</p>
                        <p className="text-sm text-[var(--text-muted)] font-mono">{data.modern.context}</p>
                    </div>
                </div>

                <div className="mt-12 text-center">
                    <p className="text-sm text-[var(--text-muted)] max-w-2xl mx-auto">
                        <span className="font-bold text-[var(--text-main)]">How it works:</span> Our AI ingests unstructured clinical notes from Ayurveda, Homeopathy, or Unani, identifies the core medicinal intent, and maps it to standardized biomedical ontologies (SNOMED-CT / ICD-11) for universal research compatibility.
                    </p>
                </div>
            </div>
        </Reveal>
    )
}

// Stakeholder Bento Grid
const StakeholderSection = () => {
    return (
        <div className="max-w-7xl mx-auto px-6 py-24">
            <Reveal className="text-center mb-16">
                <h2 className="text-4xl font-bold text-[var(--text-main)] mb-4">Unified Value, <span className="text-[var(--col-primary)]">Tailored Utility</span></h2>
                <p className="text-lg text-[var(--text-muted)]">A single platform serving the entire integrative healthcare ecosystem.</p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(300px,auto)]">
                
                {/* Doctor Card - Large */}
                <Reveal delay={0.1} className="md:col-span-2 relative group overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)]/40 backdrop-blur-sm p-8 flex flex-col justify-between hover:border-[var(--col-deep)] transition-all duration-500 cursor-default">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--col-deep)]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-[var(--col-deep)]/10 transition-colors"></div>
                    
                    <div className="relative z-10">
                        <div className="w-12 h-12 rounded-xl bg-[var(--col-deep)] text-white flex items-center justify-center mb-6 shadow-lg">
                            <Stethoscope size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-[var(--text-main)] mb-2">For Practitioners</h3>
                        <p className="text-[var(--text-muted)] max-w-md text-lg">
                            Validate your traditional protocols with modern evidence. Clinicox provides real-time "drug-herb interaction" checks and suggests integrative therapies based on millions of global outcomes.
                        </p>
                    </div>

                    <div className="mt-8 flex gap-4">
                        <div className="px-4 py-2 rounded-lg bg-[var(--bg-main)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-muted)]">Interaction Checks</div>
                        <div className="px-4 py-2 rounded-lg bg-[var(--bg-main)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-muted)]">Outcome Tracking</div>
                    </div>
                </Reveal>

                {/* Patient Card - Tall */}
                <Reveal delay={0.2} className="md:row-span-2 relative group overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)]/40 backdrop-blur-sm p-8 flex flex-col hover:border-[var(--col-secondary)] transition-all duration-500 cursor-default">
                     <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[var(--col-secondary)]/10 to-transparent opacity-50"></div>
                     
                     <div className="w-12 h-12 rounded-xl bg-[var(--col-secondary)] text-[var(--bg-main)] flex items-center justify-center mb-6 shadow-lg">
                        <User size={24} />
                     </div>
                     <h3 className="text-2xl font-bold text-[var(--text-main)] mb-2">For Patients</h3>
                     <p className="text-[var(--text-muted)] mb-8">
                        Your health history, decoded and portable. Understand *why* a remedy works and carry your integrative records securely via QR code to any specialist.
                     </p>
                     
                     <div className="mt-auto bg-[var(--bg-main)]/50 rounded-xl p-4 border border-[var(--border-color)] backdrop-blur-md">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center">
                                <Zap size={16} className="text-slate-500" />
                            </div>
                            <div>
                                <div className="text-xs font-bold text-[var(--text-main)]">Secure Health ID</div>
                                <div className="text-[10px] text-[var(--text-muted)]">Generated 2m ago</div>
                            </div>
                        </div>
                        <div className="w-full h-2 bg-[var(--border-color)] rounded-full overflow-hidden">
                            <div className="h-full w-3/4 bg-[var(--col-secondary)]"></div>
                        </div>
                     </div>
                </Reveal>

                {/* Researcher Card */}
                <Reveal delay={0.3} className="md:col-span-2 relative group overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)]/40 backdrop-blur-sm p-8 flex flex-col justify-between hover:border-[var(--col-primary)] transition-all duration-500 cursor-default">
                    <div className="absolute top-0 left-0 w-64 h-64 bg-[var(--col-primary)]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 group-hover:bg-[var(--col-primary)]/10 transition-colors"></div>

                    <div className="relative z-10">
                        <div className="w-12 h-12 rounded-xl bg-[var(--col-primary)] text-[var(--bg-main)] flex items-center justify-center mb-6 shadow-lg">
                            <Database size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-[var(--text-main)] mb-2">For Researchers</h3>
                        <p className="text-[var(--text-muted)] max-w-md text-lg">
                            Access the world's first "Rosetta Stone" for medical data. Mine patterns across Allopathy and Ayurveda to discover novel compounds and treatment synergies.
                        </p>
                    </div>

                     <div className="absolute right-8 bottom-8 hidden md:block opacity-20 group-hover:opacity-40 transition-opacity">
                        <Activity size={120} />
                     </div>
                </Reveal>

            </div>
        </div>
    )
}

export default function NewLandingPage({ setActiveTab, theme, toggleTheme }: NewLandingPageProps) {
  return (
    <main className="relative w-full min-h-screen overflow-x-hidden bg-[var(--bg-main)]">
      <Navbar 
        onLoginClick={() => setActiveTab('login')} 
        onNavigate={setActiveTab}
        theme={theme}
        toggleTheme={toggleTheme} 
      />
      
      {/* Background stays persistent */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <HologramBackground theme={theme} />
      </div>
      
      {/* Gradient overlay to ensure text readability over hologram */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-b from-transparent via-[var(--bg-main)]/20 to-[var(--bg-main)]"></div>

      <div className="relative z-10">
        <Hero onLoginClick={() => setActiveTab('login')} />
      </div>

      {/* Stats Strip - Enhanced */}
      <Reveal className="relative z-10 border-y border-[var(--border-color)]/50 bg-[var(--bg-main)]/30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex flex-wrap justify-between items-center gap-8 md:gap-0">
                <div className="flex items-center gap-4">
                    <span className="text-3xl font-bold text-[var(--text-main)] font-mono">30+</span>
                    <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider leading-tight">Medical<br/>Systems</span>
                </div>
                <div className="h-8 w-px bg-[var(--border-color)] hidden md:block"></div>
                <div className="flex items-center gap-4">
                    <span className="text-3xl font-bold text-[var(--text-main)] font-mono">1.2M</span>
                    <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider leading-tight">Data<br/>Points</span>
                </div>
                <div className="h-8 w-px bg-[var(--border-color)] hidden md:block"></div>
                <div className="flex items-center gap-4">
                    <span className="text-3xl font-bold text-[var(--text-main)] font-mono">100%</span>
                    <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider leading-tight">GDPR/HIPAA<br/>Compliant</span>
                </div>
                <div className="h-8 w-px bg-[var(--border-color)] hidden md:block"></div>
                <div className="flex items-center gap-3 px-4 py-2 bg-[var(--col-primary)]/10 rounded-lg border border-[var(--col-primary)]/20">
                     <div className="w-2 h-2 bg-[var(--col-primary)] rounded-full animate-pulse"></div>
                     <span className="text-xs font-bold text-[var(--col-primary)] uppercase tracking-widest">Live Engine</span>
                </div>
            </div>
        </div>
      </Reveal>

      {/* Main Content Area */}
      <section className="relative z-10 pb-20 pt-10">
          
          {/* 1. The Translation Demo */}
          <TranslationEngineDemo />

          {/* 2. Stakeholder Grid */}
          <StakeholderSection />

          {/* 3. Call to Action */}
          <div className="max-w-5xl mx-auto px-6 py-20 text-center">
              <Reveal className="p-12 rounded-[3rem] bg-[var(--text-main)] text-[var(--bg-main)] relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                  
                  <div className="relative z-10">
                      <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Ready to unify your research?</h2>
                      <p className="text-lg opacity-80 max-w-2xl mx-auto mb-8">Join the network of forward-thinking clinics and research institutes defining the future of integrative medicine.</p>
                      
                      <div className="flex flex-col sm:flex-row justify-center gap-4">
                          <button onClick={() => setActiveTab('login')} className="px-8 py-4 bg-[var(--bg-main)] text-[var(--text-main)] rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-xl">
                              Get Started Now
                          </button>
                          <button className="px-8 py-4 bg-transparent border border-[var(--bg-main)]/30 text-[var(--bg-main)] rounded-xl font-bold text-lg hover:bg-[var(--bg-main)]/10 transition-colors">
                              Schedule Demo
                          </button>
                      </div>
                  </div>
              </Reveal>
          </div>
      </section>

      <Reveal className="relative z-10 py-16 border-t border-[var(--border-color)] bg-[var(--bg-main)]/80 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-4 gap-12">
            <div className="col-span-2">
                <div className="flex items-center gap-2 mb-4">
                     <div className="w-8 h-8 rounded-lg bg-[var(--col-deep)] flex items-center justify-center text-white font-bold">CX</div>
                     <span className="text-xl font-bold text-[var(--text-main)]">Clinicox</span>
                </div>
                <p className="text-[var(--text-muted)] max-w-sm text-sm leading-relaxed">
                    Bridging the gap between ancient healing traditions and modern medical science through ethical AI and secure data fusion.
                </p>
            </div>
            
            <div>
                <h4 className="font-bold text-[var(--text-main)] mb-4">Platform</h4>
                <ul className="space-y-2 text-sm text-[var(--text-muted)]">
                    <li><a href="#" className="hover:text-[var(--col-primary)]">Knowledge Graph</a></li>
                    <li><a href="#" className="hover:text-[var(--col-primary)]">Data Security</a></li>
                    <li><a href="#" className="hover:text-[var(--col-primary)]">API Access</a></li>
                </ul>
            </div>
            
            <div>
                <h4 className="font-bold text-[var(--text-main)] mb-4">Company</h4>
                <ul className="space-y-2 text-sm text-[var(--text-muted)]">
                    <li><a href="#" className="hover:text-[var(--col-primary)]">About Us</a></li>
                    <li><a href="#" className="hover:text-[var(--col-primary)]">Research Partners</a></li>
                    <li><a href="#" className="hover:text-[var(--col-primary)]">Contact</a></li>
                </ul>
            </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12 pt-8 border-t border-[var(--border-color)] flex flex-col md:flex-row justify-between items-center text-xs text-[var(--text-muted)]">
            <p>© 2024 Clinicox Intelligence Inc. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
                <span>Privacy Policy</span>
                <span>Terms of Service</span>
            </div>
        </div>
      </Reveal>
    </main>
  );
}
