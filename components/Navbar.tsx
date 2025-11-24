
import React from "react";
import { Sun, Moon, Zap } from "lucide-react";

interface NavbarProps {
  onLoginClick: () => void;
  onNavigate: (tab: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function Navbar({ onLoginClick, onNavigate, theme, toggleTheme }: NavbarProps) {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 bg-transparent">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onNavigate('home')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--col-deep)] to-[var(--col-primary)] flex items-center justify-center shadow-lg shadow-[var(--col-primary)]/20 transition-transform group-hover:scale-105 group-hover:rotate-3">
            <Zap size={20} className="text-white fill-white" />
          </div>
          <div className="flex flex-col">
             <span className="font-bold text-lg tracking-tight text-[var(--text-main)] leading-none">Clinicox</span>
             <span className="text-[9px] uppercase tracking-[0.2em] text-[var(--col-primary)] font-medium">Intelligence</span>
          </div>
        </div>

        <div className="flex items-center gap-6 text-sm font-medium">
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => onNavigate('about')} className="text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors relative group">
                Methodology
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--col-primary)] transition-all group-hover:w-full"></span>
            </button>
            <button onClick={() => onNavigate('about')} className="text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors relative group">
                Ecosystem
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--col-primary)] transition-all group-hover:w-full"></span>
            </button>
          </div>

          <div className="h-6 w-px bg-[var(--border-color)] hidden md:block"></div>

          <button 
            onClick={toggleTheme}
            className="p-2.5 rounded-full text-[var(--text-muted)] hover:text-[var(--col-primary)] hover:bg-[var(--col-primary)]/10 transition-all"
          >
            {theme === 'light' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button 
            onClick={onLoginClick} 
            className="px-6 py-2.5 rounded-lg bg-[var(--text-main)] hover:bg-[var(--text-main)]/90 transition-all shadow-lg hover:shadow-[var(--col-primary)]/20 transform hover:-translate-y-0.5 active:translate-y-0"
            style={{ color: 'var(--bg-main)' }}
          >
            Access Portal
          </button>
        </div>
      </div>
    </nav>
  );
}
