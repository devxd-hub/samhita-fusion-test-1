
import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import PatientIntake from './components/PatientIntake';
import KnowledgeGraph from './components/KnowledgeGraph';
import ChatAssistant from './components/ChatAssistant';
import Analytics from './components/Analytics';
import LoginPanel from './components/LoginPanel';
import AdminDashboard from './components/AdminDashboard';
import NewLandingPage from './components/NewLandingPage';
import About from './components/About';
import Contact from './components/Contact';
import { UserRole } from './types';
import { Heart, ChevronRight, Activity, ShieldCheck, LogIn, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Global Contexts ---
interface ToastContextType {
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
}
const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within a ToastProvider');
  return context;
};

// Toast Component
const ToastContainer: React.FC<{ toasts: { id: number; message: string; type: 'success' | 'error' | 'info' }[]; removeToast: (id: number) => void }> = ({ toasts, removeToast }) => {
  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.9 }}
            className={`pointer-events-auto px-4 py-3 rounded-xl shadow-lg border flex items-center gap-3 min-w-[300px] backdrop-blur-md ${
              toast.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-600' :
              toast.type === 'error' ? 'bg-red-500/10 border-red-500/20 text-red-600' :
              'bg-blue-500/10 border-blue-500/20 text-blue-600'
            }`}
          >
            <div className={`w-2 h-2 rounded-full ${
               toast.type === 'success' ? 'bg-green-500' :
               toast.type === 'error' ? 'bg-red-500' : 'bg-blue-500'
            }`}></div>
            <span className="text-sm font-medium">{toast.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

// --- Background Components ---

const NanoNetworkBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;
    
    // Configuration
    const particleCount = 120; // Foreground nodes
    const dustCount = 300; // Background dust
    const connectionDist = 140;
    const mouseDist = 200;
    
    // State
    const particles: any[] = [];
    const dust: any[] = [];
    const ripples: any[] = [];
    const photons: any[] = []; // Data packets
    let scannerY = 0;

    class Particle {
      x: number; y: number; vx: number; vy: number; size: number; z: number; baseX: number; baseY: number;
      constructor(isDust = false) {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.baseX = this.x;
        this.baseY = this.y;
        this.vx = (Math.random() - 0.5) * (isDust ? 0.2 : 0.5);
        this.vy = (Math.random() - 0.5) * (isDust ? 0.2 : 0.5);
        this.size = isDust ? Math.random() * 1 : Math.random() * 2 + 1;
        this.z = isDust ? Math.random() * 0.5 : Math.random() * 0.5 + 0.5; // Depth factor
      }
      update() {
        // Organic sine movement
        this.x += this.vx + Math.sin(Date.now() * 0.001 + this.y * 0.01) * 0.2;
        this.y += this.vy + Math.cos(Date.now() * 0.001 + this.x * 0.01) * 0.2;

        // Mouse repulsion
        const dx = mouse.current.x - this.x;
        const dy = mouse.current.y - this.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < mouseDist) {
            const force = (mouseDist - dist) / mouseDist;
            const angle = Math.atan2(dy, dx);
            this.x -= Math.cos(angle) * force * 2;
            this.y -= Math.sin(angle) * force * 2;
        }

        // Ripple effect
        ripples.forEach(r => {
            const rdx = r.x - this.x;
            const rdy = r.y - this.y;
            const rdist = Math.sqrt(rdx*rdx + rdy*rdy);
            if (Math.abs(rdist - r.radius) < 20) {
                this.x += (Math.random() - 0.5) * 5;
                this.y += (Math.random() - 0.5) * 5;
            }
        });

        // Screen wrap
        if (this.x < 0) this.x = w; if (this.x > w) this.x = 0;
        if (this.y < 0) this.y = h; if (this.y > h) this.y = 0;
      }
      draw() {
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, this.size * this.z, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(56, 189, 248, ${0.3 * this.z})`; // Sky Blue
        ctx!.fill();
      }
    }

    // Initialize
    for(let i=0; i<particleCount; i++) particles.push(new Particle());
    for(let i=0; i<dustCount; i++) dust.push(new Particle(true));

    const animate = () => {
      ctx.fillStyle = '#F8FAFC'; // Light bg
      ctx.fillRect(0,0,w,h);

      // Draw Volumetric Haze (Radial Gradient)
      const grad = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, w);
      grad.addColorStop(0, 'rgba(224, 242, 254, 0.2)'); // Light blue center
      grad.addColorStop(1, 'rgba(248, 250, 252, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0,0,w,h);

      // Lidar Scanner
      scannerY = (scannerY + 2) % h;
      ctx.beginPath();
      ctx.moveTo(0, scannerY);
      ctx.lineTo(w, scannerY);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.1)';
      ctx.stroke();

      // Dust Layer
      dust.forEach(p => { p.update(); p.draw(); });

      // Ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
          const r = ripples[i];
          r.radius += 5;
          r.opacity -= 0.02;
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(56, 189, 248, ${r.opacity})`;
          ctx.stroke();
          if (r.opacity <= 0) ripples.splice(i, 1);
      }

      // Active Particles & Connections
      particles.forEach((p, i) => {
        p.update();
        
        // Highlight if near scanner
        const distToScan = Math.abs(p.y - scannerY);
        if (distToScan < 50) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(56, 189, 248, ${(50-distToScan)/50 * 0.5})`;
            ctx.fill();
        }

        p.draw();

        // Connections
        for(let j=i; j<particles.length; j++) {
          const dx = p.x - particles[j].x;
          const dy = p.y - particles[j].y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          
          if (dist < connectionDist) {
             ctx.beginPath();
             ctx.strokeStyle = `rgba(148, 163, 184, ${1 - dist/connectionDist})`; // Slate-400
             ctx.lineWidth = 0.5;
             ctx.moveTo(p.x, p.y);
             ctx.lineTo(particles[j].x, particles[j].y);
             ctx.stroke();

             // Mouse interaction connection
             const mouseDx = mouse.current.x - p.x;
             const mouseDy = mouse.current.y - p.y;
             const mouseD = Math.sqrt(mouseDx*mouseDx + mouseDy*mouseDy);
             if (mouseD < 100) {
                 ctx.beginPath();
                 ctx.strokeStyle = `rgba(56, 189, 248, ${1 - mouseD/100})`; 
                 ctx.moveTo(p.x, p.y);
                 ctx.lineTo(mouse.current.x, mouse.current.y);
                 ctx.stroke();
             }
          }
        }
      });

      // Photon Data Pulses
      if (Math.random() > 0.95) {
          // Spawn photon between random connected pair
           const p1 = particles[Math.floor(Math.random() * particles.length)];
           // find neighbor
           let p2 = null;
           let minD = connectionDist;
           particles.forEach(p => {
               if (p === p1) return;
               const d = Math.hypot(p.x - p1.x, p.y - p1.y);
               if (d < connectionDist) p2 = p;
           });
           
           if (p2) photons.push({ x: p1.x, y: p1.y, tx: p2.x, ty: p2.y, progress: 0 });
      }

      for(let i = photons.length - 1; i >= 0; i--) {
          const ph = photons[i];
          ph.progress += 0.05;
          const cx = ph.x + (ph.tx - ph.x) * ph.progress;
          const cy = ph.y + (ph.ty - ph.y) * ph.progress;
          
          ctx.beginPath();
          ctx.arc(cx, cy, 2, 0, Math.PI*2);
          ctx.fillStyle = '#0EA5E9';
          ctx.fill();
          
          if(ph.progress >= 1) photons.splice(i, 1);
      }

      requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    
    const handleMouseMove = (e: MouseEvent) => {
        mouse.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseLeave = () => {
        mouse.current = { x: -1000, y: -1000 };
    };

    const handleClick = (e: MouseEvent) => {
        ripples.push({ x: e.clientX, y: e.clientY, radius: 0, opacity: 1 });
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('click', handleClick);

    return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseleave', handleMouseLeave);
        window.removeEventListener('click', handleClick);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-auto" />;
};

const ReactiveDNAHelix: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const smoothMouse = useRef({ x: 0, y: 0 });
  const isHovering = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
    let h = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;

    const str = "AGCT";
    let time = 0;
    const particles: any[] = [];
    const count = 60; // Base pairs
    const spacing = w / count; // Landscape spacing

    const animate = () => {
      ctx.clearRect(0, 0, w, h);
      time += 0.01 + (isHovering.current ? 0.03 : 0); // Faster when hovering

      // Smooth tracking physics
      const targetMouse = isHovering.current ? mouse.current : { x: w/2, y: h/2 };
      smoothMouse.current.x += (targetMouse.x - smoothMouse.current.x) * 0.06; // Fast reaction
      smoothMouse.current.y += (targetMouse.y - smoothMouse.current.y) * 0.06;

      // Rotation influence
      const rotX = (smoothMouse.current.y - h/2) * 0.001;
      const rotY = (smoothMouse.current.x - w/2) * 0.001;

      for (let i = 0; i < count; i++) {
        const xBase = (i * spacing) - (w/2); // Centered x
        const yBase = 0;

        // Double Helix Math
        const angle = (i * 0.3) + time; 
        const radius = 80;
        
        // Strand 1
        const y1 = Math.sin(angle) * radius;
        const z1 = Math.cos(angle) * radius;
        
        // Strand 2
        const y2 = Math.sin(angle + Math.PI) * radius;
        const z2 = Math.cos(angle + Math.PI) * radius;

        // 3D Projection Logic
        const perspective = 800;
        
        // Apply Tilt (Rotation matrix approx)
        const ty1 = y1 * Math.cos(rotX) - z1 * Math.sin(rotX);
        
        const scale1 = perspective / (perspective + z1 + (rotY * 100));
        const scale2 = perspective / (perspective + z2 + (rotY * 100));

        const px = (xBase) + w/2; // Base X position
        
        // Center Fade (Emerging Effect)
        const distFromCenter = Math.abs(px - w/2);
        const opacity = Math.min(1, Math.pow(distFromCenter / (w/3), 2)); // Fade out at center

        if (opacity < 0.05) continue; // Don't draw invisible center points

        // Draw Strand 1
        ctx.beginPath();
        ctx.arc(px, (h/2) + ty1 * scale1, 4 * scale1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 96, 100, ${opacity})`; // Deep Teal
        ctx.fill();

        // Draw Strand 2
        ctx.beginPath();
        ctx.arc(px, (h/2) - ty1 * scale2, 4 * scale2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(79, 163, 209, ${opacity})`; // Primary Blue
        ctx.fill();

        // Connection
        if (i % 3 === 0) {
            ctx.beginPath();
            ctx.moveTo(px, (h/2) + ty1 * scale1);
            ctx.lineTo(px, (h/2) - ty1 * scale2);
            ctx.strokeStyle = `rgba(148, 163, 184, ${opacity * 0.3})`;
            ctx.stroke();
        }
      }

      requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
        w = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
        h = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    const handleMove = (e: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        // Only track if inside the canvas vertically
        if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
            isHovering.current = true;
            mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
        } else {
            isHovering.current = false;
        }
    };

    const handleLeave = () => {
        isHovering.current = false;
    };

    window.addEventListener('resize', handleResize);
    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('mouseleave', handleLeave);

    return () => {
        window.removeEventListener('resize', handleResize);
        canvas.removeEventListener('mousemove', handleMove);
        canvas.removeEventListener('mouseleave', handleLeave);
    };

  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-auto" />;
}


const EntryScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
    const [animatePour, setAnimatePour] = useState(false);
    const [showContent, setShowContent] = useState(false);
  
    const handleInitialize = () => {
      setAnimatePour(true);
      setTimeout(() => {
        setShowContent(true);
      }, 2500);
    };
  
    return (
      <div className="fixed inset-0 z-50 bg-[#F8FAFC] flex flex-col items-center justify-center overflow-hidden">
        {/* Background: Nano Network */}
        <div className="absolute inset-0 z-0 opacity-60">
            <NanoNetworkBackground />
        </div>

        {/* DNA Helix Layer: Emerging from Center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[60vh] z-10 pointer-events-auto">
            <ReactiveDNAHelix />
        </div>
        
        {/* Central Hub UI */}
        <div className="relative z-30 flex flex-col items-center">
          
          {/* The "Pour" Beam */}
          <div className="absolute -top-[50vh] w-1 bg-gradient-to-b from-transparent via-blue-500 to-teal-500 transition-all duration-[2s] ease-in-out"
               style={{ 
                 height: animatePour ? '50vh' : '0', 
                 opacity: animatePour ? 1 : 0,
                 boxShadow: '0 0 20px #0EA5E9'
               }}>
          </div>
  
          {/* Main Biometric Core */}
          <div className="relative w-64 h-64 flex items-center justify-center">
            {/* Glass Shell */}
            <div className="absolute inset-0 rounded-full border border-slate-200 bg-white/80 backdrop-blur-xl shadow-2xl flex items-center justify-center z-20 overflow-hidden">
                 {/* Holographic Scan Line */}
                 <div className="absolute w-full h-[2px] bg-blue-400/50 top-0 animate-[scan-line_3s_linear_infinite]"></div>
                 
                 {/* Liquid Fill Container */}
                 <div className="relative w-32 h-32 flex items-center justify-center">
                    {/* Empty Heart Outline */}
                    <Heart size={120} strokeWidth={1} className="text-slate-300 absolute" />
                    
                    {/* Filling Heart Mask */}
                    <motion.div 
                        className="absolute bottom-0 w-full overflow-hidden flex items-end justify-center"
                        initial={{ height: "0%" }}
                        animate={{ height: animatePour ? "100%" : "0%" }}
                        transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
                    >
                        <Heart size={120} strokeWidth={0} fill="url(#fluidGradient)" className="drop-shadow-lg" />
                    </motion.div>

                    {/* Gradient Definition */}
                    <svg width="0" height="0">
                        <linearGradient id="fluidGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#006064" />
                            <stop offset="100%" stopColor="#4FA3D1" />
                        </linearGradient>
                    </svg>
                 </div>
            </div>
  
            {/* Rotating Rings */}
            <div className={`absolute inset-[-20px] rounded-full border border-slate-300 border-dashed z-10 ${animatePour ? 'animate-[spin-slow_10s_linear_infinite]' : ''}`}></div>
            <div className={`absolute inset-[-40px] rounded-full border border-slate-200/50 z-0 ${animatePour ? 'animate-[spin-reverse_15s_linear_infinite]' : ''}`}></div>
          </div>
  
          {/* Text & Controls */}
          <div className="mt-12 text-center z-40 relative">
            {!animatePour ? (
              <button
                onClick={handleInitialize}
                className="group relative px-8 py-4 bg-slate-900 text-white rounded-xl font-bold tracking-widest uppercase text-sm overflow-hidden shadow-xl hover:scale-105 transition-transform"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Initialize System <Activity size={16} />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-teal-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </button>
            ) : (
              <div className="h-20 flex flex-col items-center">
                  {!showContent ? (
                      <div className="font-mono text-xs text-slate-500 space-y-1">
                          <p className="animate-pulse">Mounting Neural Drivers...</p>
                          <p className="animate-pulse delay-75">Synapsing Knowledge Graph...</p>
                          <p className="animate-pulse delay-150 text-teal-600">Biometric Verification Complete.</p>
                      </div>
                  ) : (
                    <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        onClick={onComplete}
                        className="px-8 py-3 bg-gradient-to-r from-teal-600 to-blue-600 text-white rounded-full font-bold shadow-lg hover:shadow-teal-500/30 flex items-center gap-2"
                    >
                        Enter Platform <ChevronRight size={18} />
                    </motion.button>
                  )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };
  
  const TransitionScreen: React.FC = () => {
    return (
        <div className="fixed inset-0 z-[60] bg-[#F8FAFC] flex items-center justify-center">
            <div className="relative flex flex-col items-center">
                <div className="w-1 bg-gradient-to-b from-transparent via-teal-500 to-blue-600 h-[40vh] animate-pour absolute -top-[40vh]"></div>
                <div className="relative z-10 w-20 h-20 bg-white rounded-xl shadow-xl flex items-center justify-center animate-pulse-glow">
                     <ShieldCheck size={40} className="text-teal-600" />
                </div>
                <p className="mt-6 font-mono text-xs text-slate-500 animate-pulse">Securing Connection...</p>
            </div>
        </div>
    )
  }

// --- Public Navbar ---
const PublicNavbar: React.FC<{ activeTab: string, setActiveTab: (t: string) => void }> = ({ activeTab, setActiveTab }) => (
    <nav className="fixed top-0 w-full z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 font-bold text-slate-800 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center text-white">C</div>
            Clinicox
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button onClick={() => setActiveTab('home')} className={`hover:text-teal-600 ${activeTab === 'home' ? 'text-teal-600' : ''}`}>Home</button>
            <button onClick={() => setActiveTab('about')} className={`hover:text-teal-600 ${activeTab === 'about' ? 'text-teal-600' : ''}`}>About</button>
            <button onClick={() => setActiveTab('contact')} className={`hover:text-teal-600 ${activeTab === 'contact' ? 'text-teal-600' : ''}`}>Contact</button>
        </div>
        <button onClick={() => setActiveTab('login')} className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-bold hover:bg-slate-800 transition-colors flex items-center gap-2">
            <LogIn size={16} /> Login
        </button>
    </nav>
);


// --- Main App Component ---
function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>('Doctor');
  const [userName, setUserName] = useState('Dr. Anjali Gupta');
  const [toasts, setToasts] = useState<{ id: number; message: string; type: 'success' | 'error' | 'info' }[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [showSplash, setShowSplash] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Apply Theme to HTML
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const handleLogin = (role: UserRole, name: string) => {
    setIsTransitioning(true);
    setTimeout(() => {
        setUserRole(role);
        setUserName(name);
        setIsLoggedIn(true);
        setActiveTab('dashboard');
        setIsTransitioning(false);
        showToast(`Welcome back, ${name}`, 'success');
    }, 2500);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveTab('login'); // Go to login panel, which is accessible via public route logic
    showToast('Logged out successfully', 'info');
  };
  
  // Splash Screen Complete
  const handleSplashComplete = () => {
      setShowSplash(false);
  };

  if (showSplash) {
      return <EntryScreen onComplete={handleSplashComplete} />;
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      <div className="flex h-screen bg-[var(--bg-main)] text-[var(--text-main)] font-sans overflow-hidden">
        
        {isTransitioning && <TransitionScreen />}
        
        {isLoggedIn ? (
          <>
            <Sidebar 
              activeTab={activeTab} 
              setActiveTab={setActiveTab} 
              theme={theme} 
              toggleTheme={toggleTheme}
              userRole={userRole}
              userName={userName}
              onLogout={handleLogout}
            />
            <main className="flex-1 overflow-y-auto ml-64 transition-all duration-300">
              {activeTab === 'dashboard' && <Dashboard />}
              {activeTab === 'admin_panel' && <AdminDashboard />}
              {activeTab === 'intake' && <PatientIntake />}
              {activeTab === 'graph' && <KnowledgeGraph />}
              {activeTab === 'assistant' && <ChatAssistant />}
              {activeTab === 'analytics' && <Analytics />}
            </main>
          </>
        ) : (
          <div id="public-scroll-container" className="w-full h-full overflow-y-auto scroll-smooth">
             {/* Public Routing Logic */}
             {activeTab === 'home' ? (
                 <NewLandingPage setActiveTab={setActiveTab} theme={theme} toggleTheme={toggleTheme} />
             ) : activeTab === 'login' ? (
                 <>
                     <PublicNavbar activeTab={activeTab} setActiveTab={setActiveTab} />
                     <div className="pt-16 h-full">
                        <LoginPanel onLogin={handleLogin} />
                     </div>
                 </>
             ) : (
                 <>
                    <PublicNavbar activeTab={activeTab} setActiveTab={setActiveTab} />
                    <div className="pt-16 min-h-screen bg-[var(--bg-main)]">
                        {activeTab === 'about' && <About setActiveTab={setActiveTab} />}
                        {activeTab === 'contact' && <Contact />}
                    </div>
                 </>
             )}
          </div>
        )}
        
        <ToastContainer toasts={toasts} removeToast={removeToast} />
      </div>
    </ToastContext.Provider>
  );
}

export default App;
