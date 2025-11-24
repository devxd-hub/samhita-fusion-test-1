
import React, { useState } from 'react';
import { User, Stethoscope, Microscope, ShieldCheck, Mail, Lock, ArrowRight, Loader2, Info, Copy, Check } from 'lucide-react';
import { UserRole } from '../types';
import { authenticateUser, MOCK_USERS } from '../services/authService';

interface LoginPanelProps {
  onLogin: (role: UserRole, name: string) => void;
}

const LoginPanel: React.FC<LoginPanelProps> = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('Doctor');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const roles = [
    { id: 'Doctor', label: 'Practitioner', icon: Stethoscope, color: 'var(--col-deep)', desc: 'Upload cases & access clinical tools' },
    { id: 'Researcher', label: 'Researcher', icon: Microscope, color: 'var(--col-primary)', desc: 'Analyze data & view global trends' },
    { id: 'Patient', label: 'Patient', icon: User, color: 'var(--col-secondary)', desc: 'View records & QR profile' },
    { id: 'Admin', label: 'Admin', icon: ShieldCheck, color: 'var(--text-muted)', desc: 'System management' },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    
    // Simulate network delay for realism
    setTimeout(() => {
      const user = authenticateUser(email, password);

      if (user) {
        if (user.role !== selectedRole) {
           // Optional: Warn if role doesn't match email, but allow login or auto-switch
        }
        onLogin(user.role, user.name);
      } else {
        setError('Invalid email or password. Please try again.');
        setIsSubmitting(false);
      }
    }, 1000);
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const prefill = (roleId: string) => {
      const demoUser = MOCK_USERS.find(u => u.role === roleId);
      if (demoUser) {
          setEmail(demoUser.email);
          setPassword(demoUser.password || '');
          setSelectedRole(demoUser.role);
          setError('');
      }
  }

  return (
    <div className="flex-1 flex bg-[var(--bg-main)] transition-colors duration-500 h-full overflow-hidden">
      {/* Left Side - Visuals */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-[var(--sidebar-bg)] items-center justify-center">
        {/* Abstract Background Patterns */}
        <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0 100 C 20 0 50 0 100 100 Z" fill="var(--col-primary)" />
                <circle cx="50" cy="50" r="40" stroke="var(--col-deep)" strokeWidth="0.5" fill="none" />
            </svg>
        </div>
        <div className="absolute top-10 left-10 p-4 bg-[var(--bg-card)]/10 backdrop-blur-md rounded-2xl border border-[var(--col-primary)]/20">
             <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[var(--col-primary)] flex items-center justify-center text-[var(--sidebar-bg)] font-bold">C</div>
                <span className="text-[var(--sidebar-text)] font-semibold tracking-wide">Clinicox</span>
             </div>
        </div>
        
        <div className="relative z-10 max-w-md text-center p-8">
            <div className="loader mx-auto mb-8" style={{ '--size': '150px' } as React.CSSProperties}>
                 <div className="box" style={{"--i": 1, "--inset": "44%"} as React.CSSProperties}></div>
                 <div className="box" style={{"--i": 2, "--inset": "40%"} as React.CSSProperties}></div>
                 <div className="logo opacity-50"><Stethoscope size={40} /></div>
            </div>
            <h1 className="text-4xl font-bold text-[var(--sidebar-text)] mb-4 tracking-tight">Integrative Intelligence.</h1>
            <p className="text-[var(--text-muted)] text-lg leading-relaxed">
                Uniting Allopathy, Ayurveda, and Homeopathy into a single, AI-powered research network.
            </p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 lg:p-12 relative overflow-y-auto">
        <div className="w-full max-w-md space-y-6 animate-in slide-in-from-bottom-8 duration-700 fade-in">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-[var(--text-main)]">Welcome Back</h2>
            <p className="text-[var(--text-muted)] mt-2">Please select your role to continue</p>
          </div>

          {/* Role Selection */}
          <div className="grid grid-cols-2 gap-3">
            {roles.map((role) => {
              const Icon = role.icon;
              const isSelected = selectedRole === role.id;
              return (
                <button
                  key={role.id}
                  onClick={() => prefill(role.id)}
                  className={`p-4 rounded-xl border-2 text-left transition-all duration-300 relative overflow-hidden group ${
                    isSelected 
                      ? 'border-[var(--col-deep)] bg-[var(--col-deep)]/5' 
                      : 'border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--col-primary)]'
                  }`}
                >
                  <div className={`mb-2 ${isSelected ? 'text-[var(--col-deep)]' : 'text-[var(--text-muted)] group-hover:text-[var(--col-primary)]'}`}>
                    <Icon size={24} />
                  </div>
                  <div className={`font-semibold text-sm ${isSelected ? 'text-[var(--col-deep)]' : 'text-[var(--text-main)]'}`}>
                    {role.label}
                  </div>
                  {isSelected && (
                    <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[var(--col-deep)] animate-pulse"></div>
                  )}
                </button>
              );
            })}
          </div>

          {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-600 text-sm flex items-center gap-2 animate-in slide-in-from-top-2">
                  <Info size={16} />
                  {error}
              </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
                <label className="text-sm font-medium text-[var(--text-main)]">Email Address</label>
                <div className="relative group">
                    <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] group-focus-within:text-[var(--col-deep)] transition-colors" />
                    <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@clinicox.health"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-2 focus:ring-[var(--col-deep)] focus:border-transparent outline-none transition-all"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <div className="flex justify-between">
                    <label className="text-sm font-medium text-[var(--text-main)]">Password</label>
                    <a href="#" className="text-sm text-[var(--col-deep)] hover:underline">Forgot?</a>
                </div>
                <div className="relative group">
                    <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] group-focus-within:text-[var(--col-deep)] transition-colors" />
                    <input 
                        type="password" 
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-2 focus:ring-[var(--col-deep)] focus:border-transparent outline-none transition-all"
                    />
                </div>
            </div>

            <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-[var(--col-deep)] text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-[var(--col-deep)]/20 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
            >
                {isSubmitting ? (
                    <>
                        <Loader2 size={20} className="animate-spin" />
                        Authenticating...
                    </>
                ) : (
                    <>
                        Access Portal <ArrowRight size={20} />
                    </>
                )}
            </button>
          </form>

          {/* Demo Credentials Widget */}
          <div className="mt-8 pt-6 border-t border-[var(--border-color)]">
              <p className="text-xs font-bold text-[var(--text-muted)] uppercase mb-3">Demo Credentials (Click Role to Auto-Fill)</p>
              <div className="space-y-2 bg-[var(--bg-input)] p-3 rounded-lg border border-[var(--border-color)]">
                  {MOCK_USERS.map((user, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs p-1 hover:bg-[var(--bg-main)] rounded transition-colors">
                          <div className="flex items-center gap-2">
                              <span className={`w-2 h-2 rounded-full ${
                                  user.role === 'Doctor' ? 'bg-[var(--col-deep)]' :
                                  user.role === 'Researcher' ? 'bg-[var(--col-primary)]' :
                                  user.role === 'Patient' ? 'bg-[var(--col-secondary)]' : 'bg-gray-400'
                              }`}></span>
                              <span className="font-semibold text-[var(--text-main)] w-20">{user.role}:</span>
                              <span className="text-[var(--text-muted)] font-mono">{user.email}</span>
                          </div>
                          <button 
                            onClick={() => copyToClipboard(user.password || '', idx)}
                            className="text-[var(--col-deep)] hover:text-[var(--col-primary)] flex items-center gap-1 bg-[var(--bg-card)] px-2 py-0.5 rounded border border-[var(--border-color)]"
                            title="Copy Password"
                          >
                             {copiedIndex === idx ? <Check size={10} /> : <Copy size={10} />}
                             <span className="font-mono">{user.password}</span>
                          </button>
                      </div>
                  ))}
              </div>
          </div>
          
          <div className="text-center text-xs text-[var(--text-muted)] mt-6">
            By accessing Clinicox, you agree to our <a href="#" className="underline hover:text-[var(--text-main)]">HIPAA Compliance Protocol</a> and <a href="#" className="underline hover:text-[var(--text-main)]">Data Privacy Policy</a>.
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPanel;
