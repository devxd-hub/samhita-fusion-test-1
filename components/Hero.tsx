
import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ArrowDown, CheckCircle2, Globe, ShieldCheck } from "lucide-react";

interface HeroProps {
  onLoginClick: () => void;
}

export default function Hero({ onLoginClick }: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-anim", {
        y: 60, 
        opacity: 0, 
        duration: 1.2, 
        stagger: 0.15,
        ease: "power3.out"
      });
      
      gsap.to(".scroll-indicator", {
        y: 10,
        opacity: 0.5,
        repeat: -1,
        yoyo: true,
        duration: 1.5,
        ease: "sine.inOut"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative z-10 flex flex-col items-center justify-center min-h-[90vh] px-6 md:px-20 pt-32">
      
      <div className="max-w-5xl w-full text-center flex flex-col items-center relative" ref={textRef}>
        
        {/* Live Status Badge */}
        <div className="hero-anim mb-8 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--bg-card)]/50 backdrop-blur-md border border-[var(--border-color)] shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-xs font-bold text-[var(--text-main)] tracking-wide">NETWORK OPERATIONAL</span>
            <span className="w-px h-3 bg-[var(--border-color)] mx-1"></span>
            <span className="text-[10px] text-[var(--text-muted)] font-mono">V.2.4.0</span>
        </div>

        <h1 className="hero-anim text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] text-[var(--text-main)] tracking-tight mb-8">
          The Universal <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--col-deep)] via-[var(--col-primary)] to-[var(--col-secondary)]">
            Health Translator
          </span>
        </h1>

        <p className="hero-anim text-lg md:text-xl text-[var(--text-muted)] max-w-2xl leading-relaxed font-light mb-12">
          We don't just digitize data; we decode it. Clinicox is the first AI engine that translates ancient medical concepts into modern physiological standards.
        </p>

        <div className="hero-anim flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button 
            onClick={onLoginClick}
            className="group relative px-8 py-4 rounded-xl bg-[var(--text-main)] text-[var(--bg-main)] font-bold text-lg overflow-hidden shadow-2xl hover:shadow-[var(--col-primary)]/30 transition-all w-full sm:w-auto"
          >
            <span className="relative z-10 flex items-center justify-center gap-3">
                Launch Dashboard
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--col-primary)] to-[var(--col-deep)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>

          <button className="px-8 py-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]/50 backdrop-blur-sm text-[var(--text-main)] font-semibold hover:bg-[var(--bg-card)] transition-colors w-full sm:w-auto flex items-center gap-2 justify-center group">
            See the Research <ArrowDown size={18} className="group-hover:translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Trust Indicators */}
        <div className="hero-anim mt-16 flex flex-wrap justify-center gap-6 md:gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
             <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-main)]">
                <Globe size={16} /> WHO TM Compliant
             </div>
             <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-main)]">
                <ShieldCheck size={16} /> HIPAA Ready
             </div>
             <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-main)]">
                <CheckCircle2 size={16} /> 12k+ Cases Processed
             </div>
        </div>

      </div>
    </section>
  );
}
