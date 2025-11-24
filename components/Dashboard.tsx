
import React, { useState, useEffect } from 'react';
import { Users, Share2, Globe, ShieldCheck, Bell, QrCode, ArrowUpRight, AlertTriangle, Quote, X, RefreshCw } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useToast } from '../App';

const data = [
  { name: 'Allopathy', cases: 4000 },
  { name: 'Ayurveda', cases: 3000 },
  { name: 'Homeopathy', cases: 2000 },
  { name: 'Unani', cases: 1000 },
];

const Dashboard: React.FC = () => {
  const { showToast } = useToast(); // Use global notification
  const CHART_COLORS = ['#87CEEB', '#008080', '#FFDAB9', '#B2D8B2'];
  
  // Dynamic Wisdom State
  const [quoteIndex, setQuoteIndex] = useState(0);
  const quotes = [
    "Ayurveda teaches that health is the balance of the three doshas: Vata, Pitta, and Kapha.",
    "Integrative medicine heals the person, not just the disease.",
    "Let food be thy medicine and medicine be thy food. - Hippocrates",
    "TCM emphasizes the flow of Qi for maintaining vitality and longevity."
  ];

  // Alerts State for interactivity
  const [alerts, setAlerts] = useState([
    { id: 1, title: 'Diabetes & Turmeric', time: '2h ago', type: 'correlation', icon: ArrowUpRight, color: 'text-[var(--col-deep)]' },
    { id: 2, title: 'Migraine Outbreak (North)', time: '4h ago', type: 'alert', icon: AlertTriangle, color: 'text-[var(--col-warm)]' },
  ]);

  const dismissAlert = (id: number) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
    showToast("Alert dismissed from dashboard", "info");
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex(prev => (prev + 1) % quotes.length);
    }, 10000); // Auto-rotate quote every 10s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-main)] tracking-tight">Overview</h1>
          <p className="text-[var(--text-muted)] mt-2">Integrative Health Data Network Status</p>
        </div>
        <div className="flex gap-3">
           <button className="p-2.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--col-deep)] transition-colors relative shadow-sm hover:shadow-md">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[var(--bg-card)]"></span>
           </button>
        </div>
      </header>

      {/* Dynamic Daily Wisdom Widget */}
      <div className="w-full bg-[var(--col-primary-dim)] border border-[var(--col-primary)]/20 rounded-xl p-4 flex items-center gap-4 relative overflow-hidden">
         <div className="text-[var(--col-deep)] opacity-20 absolute -left-2 -top-2 transform -rotate-12">
           <Quote size={60} />
         </div>
         <div className="z-10 flex-1 ml-8">
            <p className="text-[var(--col-deep)] font-medium italic animate-in fade-in duration-700 key={quoteIndex}">
                "{quotes[quoteIndex]}"
            </p>
            <span className="text-xs text-[var(--col-deep)] opacity-70 mt-1 block uppercase tracking-wide font-bold">Daily Insight</span>
         </div>
         <button onClick={() => setQuoteIndex((prev) => (prev + 1) % quotes.length)} className="p-2 hover:bg-[var(--bg-card)]/50 rounded-full transition-colors text-[var(--col-deep)]">
            <RefreshCw size={16} />
         </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Integrated Cases', value: '12,450', icon: Users, color: 'var(--col-primary)', bg: 'var(--col-primary-dim)' },
          { label: 'Cross-System Matches', value: '3,210', icon: Share2, color: 'var(--col-deep)', bg: 'var(--bg-main)' }, 
          { label: 'WHO TM Codes Mapped', value: '89%', icon: Globe, color: '#8b5cf6', bg: '#F3E8FF' }, 
          { label: 'De-identified Records', value: '100%', icon: ShieldCheck, color: 'var(--col-secondary)', bg: '#F0FDF4' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-[var(--bg-card)] rounded-xl p-6 shadow-sm border border-[var(--border-color)] hover:shadow-md transition-all duration-300 group cursor-default hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-[var(--text-muted)]">{stat.label}</p>
                <h3 className="text-2xl font-bold text-[var(--text-main)] mt-1">{stat.value}</h3>
              </div>
              <div 
                className="p-3 rounded-lg transition-transform group-hover:scale-110"
                style={{ backgroundColor: stat.bg, color: stat.color }}
              >
                <stat.icon size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="bg-[var(--bg-card)] rounded-xl p-6 shadow-sm border border-[var(--border-color)] lg:col-span-2 flex flex-col">
          <div className="flex justify-between items-center mb-6">
             <h3 className="text-lg font-bold text-[var(--text-main)]">Global Contributions by System</h3>
             <button 
               onClick={() => showToast("Downloading CSV report...", "success")} 
               className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--bg-main)] text-[var(--text-muted)] border border-[var(--border-color)] hover:border-[var(--col-primary)] transition-colors"
             >
               Export CSV
             </button>
          </div>
          <div className="h-72 w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" opacity={0.5} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-main)', borderRadius: '8px', border: '1px solid var(--border-color)', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                    cursor={{ fill: 'var(--bg-main)', opacity: 0.5 }}
                />
                <Bar dataKey="cases" radius={[4, 4, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions & Insights */}
        <div className="space-y-6">
          {/* Patient QR Generator Card */}
          <div className="bg-gradient-to-br from-[var(--col-deep)] to-teal-900 rounded-xl p-6 text-white shadow-lg relative overflow-hidden group">
             <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2 opacity-90">
                  <QrCode size={20} />
                  <span className="text-sm font-medium">Patient Profile</span>
                </div>
                <h3 className="text-xl font-bold mb-4">Generate Secure QR</h3>
                <p className="text-sm opacity-80 mb-4">Instantly share de-identified record summaries with patients or referrals.</p>
                <button 
                  onClick={() => showToast("QR Code Generated & Copied to Clipboard", "success")}
                  className="w-full py-2 bg-white text-[var(--col-deep)] font-semibold rounded-lg text-sm hover:bg-opacity-90 transition-colors shadow-sm"
                >
                  Create QR Code
                </button>
             </div>
             <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-700"></div>
          </div>

          {/* Recent Alerts */}
          <div className="bg-[var(--bg-card)] rounded-xl p-6 shadow-sm border border-[var(--border-color)]">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-[var(--text-main)]">AI Disease Trend Detector</h3>
                <span className="text-[10px] uppercase font-bold text-[var(--col-primary)] bg-[var(--col-primary-dim)] px-2 py-1 rounded-full">Live</span>
            </div>
            
            <div className="space-y-4">
              {alerts.length === 0 ? (
                <p className="text-sm text-[var(--text-muted)] italic text-center py-4">No active alerts at this time.</p>
              ) : (
                alerts.map((item) => (
                    <div key={item.id} className="flex items-start gap-4 pb-4 border-b border-[var(--border-color)] last:border-0 last:pb-0 relative group">
                    <div className={`p-2 rounded-lg bg-[var(--bg-main)] ${item.color}`}>
                        {/* @ts-ignore */}
                        <item.icon size={16} />
                    </div>
                    <div className="flex-1">
                        <h4 className="text-sm font-semibold text-[var(--text-main)]">{item.title}</h4>
                        <span className="text-xs text-[var(--text-muted)] mt-1 block">{item.time} • AI Confidence 92%</span>
                    </div>
                    <button 
                        onClick={() => dismissAlert(item.id)}
                        className="absolute right-0 top-0 opacity-0 group-hover:opacity-100 p-1 hover:bg-[var(--bg-main)] rounded text-[var(--text-muted)] transition-all"
                    >
                        <X size={14} />
                    </button>
                    </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
