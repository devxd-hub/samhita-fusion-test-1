
import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, Server, Users, Activity, AlertTriangle, Search, 
  Database, Lock, Cpu, Globe, Zap, FileCode, CheckCircle, XCircle,
  Network, Languages, Megaphone, Download, FileText, Share2, PieChart
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart as RechartsPieChart, Pie } from 'recharts';
import { AdminSystemMetric, SecurityLog, PendingUser } from '../types';
import { useToast } from '../App';

const apiTrafficData = [
  { time: '00:00', requests: 1200, latency: 45 },
  { time: '04:00', requests: 900, latency: 40 },
  { time: '08:00', requests: 3500, latency: 120 },
  { time: '12:00', requests: 5200, latency: 210 },
  { time: '16:00', requests: 4800, latency: 180 },
  { time: '20:00', requests: 2100, latency: 90 },
  { time: '23:59', requests: 1500, latency: 60 },
];

const intakeData = [
  { name: 'Allopathy', cases: 450 },
  { name: 'Ayurveda', cases: 320 },
  { name: 'Homeopathy', cases: 210 },
  { name: 'TCM', cases: 150 },
];

const languageData = [
  { name: 'English', value: 65, color: 'var(--col-deep)' },
  { name: 'Hindi', value: 20, color: 'var(--col-primary)' },
  { name: 'Spanish', value: 10, color: 'var(--col-secondary)' },
  { name: 'Mandarin', value: 5, color: 'var(--col-warm)' },
];

const AdminDashboard: React.FC = () => {
  const { showToast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Mock Data
  const [metrics, setMetrics] = useState<AdminSystemMetric[]>([
    { label: 'CPU Load', value: 42, status: 'optimal', unit: '%' },
    { label: 'Memory', value: 78, status: 'warning', unit: '%' },
    { label: 'API Health', value: 99.9, status: 'optimal', unit: '%' },
    { label: 'Storage', value: 65, status: 'optimal', unit: 'TB' },
  ]);

  const [logs, setLogs] = useState<SecurityLog[]>([
    { id: 1, timestamp: '10:42:05', event: 'Failed login attempt (Admin)', severity: 'high', ip: '192.168.4.12' },
    { id: 2, timestamp: '10:41:12', event: 'Anonymization drift detected', severity: 'medium', ip: 'System' },
    { id: 3, timestamp: '10:39:45', event: 'New API Key generated', severity: 'low', ip: '10.0.0.5' },
    { id: 4, timestamp: '10:35:00', event: 'Bulk export request (Researcher)', severity: 'medium', ip: '172.16.0.22' },
  ]);

  const [pendingUsers, setPendingUsers] = useState<PendingUser[]>([
    { id: 101, name: 'Dr. Sarah Jenkin', role: 'Doctor', institution: 'Mayo Integrative', status: 'pending', date: '2023-10-24' },
    { id: 102, name: 'Prof. A. Kumar', role: 'Researcher', institution: 'AIIA Delhi', status: 'pending', date: '2023-10-24' },
    { id: 103, name: 'City Hospital Admin', role: 'Admin', institution: 'City General', status: 'pending', date: '2023-10-23' },
  ]);

  const handleVerifyUser = (id: number, action: 'verify' | 'reject') => {
    setPendingUsers(prev => prev.filter(u => u.id !== id));
    showToast(`User ${action === 'verify' ? 'Verified' : 'Rejected'} successfully`, action === 'verify' ? 'success' : 'error');
  };

  const handleBroadcast = () => {
    showToast("System Alert Broadcasted to all active sessions", "info");
  };

  const handleExport = () => {
      showToast("Generating Full System Audit Log (CSV)...", "success");
  }

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto min-h-screen">
      
      {/* 1. Header & Global Actions */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-main)] tracking-tight flex items-center gap-3">
            <ShieldCheck className="text-[var(--col-deep)]" size={32} />
            Command Center
          </h1>
          <p className="text-[var(--text-muted)] mt-1 font-mono text-sm">System Status: Operational | Security Level: <span className="text-[var(--col-secondary)]">Normal</span></p>
        </div>

        <div className="flex items-center gap-3 w-full lg:w-auto">
            {/* Global Actions for Admin */}
            <button 
                onClick={handleBroadcast}
                className="p-3 rounded-xl bg-[var(--col-warm)]/10 text-[var(--col-warm)] border border-[var(--col-warm)]/20 hover:bg-[var(--col-warm)] hover:text-[var(--bg-card)] transition-colors flex items-center gap-2 text-sm font-bold"
                title="Broadcast Alert"
            >
                <Megaphone size={18} /> <span className="hidden sm:inline">Broadcast</span>
            </button>
            <button 
                onClick={handleExport}
                className="p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--col-deep)] hover:border-[var(--col-deep)] transition-colors flex items-center gap-2 text-sm font-bold"
                title="Export Logs"
            >
                <Download size={18} /> <span className="hidden sm:inline">Audit Export</span>
            </button>
            
            <div className="relative flex-1 lg:w-80 group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="text-[var(--text-muted)] group-focus-within:text-[var(--col-primary)] transition-colors" size={18} />
                </div>
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 rounded-xl bg-[var(--bg-card)]/50 backdrop-blur border border-[var(--border-color)] text-[var(--text-main)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--col-primary)] focus:border-transparent transition-all shadow-sm"
                    placeholder="Search Users, Logs, Cases..."
                />
            </div>
        </div>
      </div>

      {/* 2. System Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, idx) => (
          <div key={idx} className="bg-[var(--bg-card)] rounded-xl p-5 border border-[var(--border-color)] shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4 relative z-10">
              <span className="text-[var(--text-muted)] text-sm font-semibold uppercase tracking-wider">{metric.label}</span>
              <Activity size={16} className={metric.status === 'optimal' ? 'text-[var(--col-secondary)]' : 'text-[var(--col-warm)]'} />
            </div>
            <div className="flex items-baseline gap-1 relative z-10">
              <span className="text-3xl font-bold text-[var(--text-main)] font-mono">{metric.value}</span>
              <span className="text-xs text-[var(--text-muted)]">{metric.unit}</span>
            </div>
            {/* Progress Bar Visual */}
            <div className="w-full bg-[var(--bg-main)] h-1.5 rounded-full mt-4 relative z-10 overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ${
                    metric.status === 'optimal' ? 'bg-[var(--col-secondary)]' : 
                    metric.status === 'warning' ? 'bg-[var(--col-warm)]' : 'bg-red-500'
                }`} 
                style={{ width: `${metric.value}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* 3. Main Data Monitor (Charts) */}
        <div className="xl:col-span-2 space-y-8">
            {/* Traffic Chart */}
            <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] shadow-sm p-6">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="text-lg font-bold text-[var(--text-main)] flex items-center gap-2">
                            <Globe size={18} className="text-[var(--col-primary)]" />
                            Global API Traffic & Latency
                        </h3>
                    </div>
                    <div className="flex gap-2">
                         <span className="flex items-center gap-1 text-xs text-[var(--text-muted)]"><span className="w-2 h-2 rounded-full bg-[var(--col-primary)]"></span> Requests</span>
                         <span className="flex items-center gap-1 text-xs text-[var(--text-muted)]"><span className="w-2 h-2 rounded-full bg-[var(--col-deep)]"></span> Latency</span>
                    </div>
                </div>
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={apiTrafficData}>
                        <defs>
                        <linearGradient id="colorReq" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="var(--col-primary)" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="var(--col-primary)" stopOpacity={0}/>
                        </linearGradient>
                        </defs>
                        <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" opacity={0.3} />
                        <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', color: 'var(--text-main)' }} />
                        <Area type="monotone" dataKey="requests" stroke="var(--col-primary)" strokeWidth={2} fillOpacity={1} fill="url(#colorReq)" />
                        <Area type="monotone" dataKey="latency" stroke="var(--col-deep)" strokeWidth={2} fill="transparent" />
                    </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Data Fusion & Intake */}
                <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] shadow-sm p-6">
                    <h3 className="text-sm font-bold text-[var(--text-main)] uppercase tracking-wider mb-4 flex items-center gap-2">
                        <Database size={16} /> Multisystem Data Fusion
                    </h3>
                    <div className="flex gap-4 mb-4">
                        <div className="flex-1 bg-[var(--bg-main)] p-3 rounded-lg border border-[var(--border-color)]">
                             <span className="text-[10px] uppercase text-[var(--text-muted)] block">Records Fused</span>
                             <span className="text-xl font-bold text-[var(--col-deep)]">12,405</span>
                        </div>
                        <div className="flex-1 bg-[var(--bg-main)] p-3 rounded-lg border border-[var(--border-color)]">
                             <span className="text-[10px] uppercase text-[var(--text-muted)] block">Mapping Success</span>
                             <span className="text-xl font-bold text-[var(--col-secondary)]">98.2%</span>
                        </div>
                    </div>
                    <div className="h-32">
                        <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={intakeData} layout="vertical">
                            <XAxis type="number" hide />
                            <YAxis dataKey="name" type="category" width={80} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }} />
                            <Bar dataKey="cases" radius={[0, 4, 4, 0]} barSize={16}>
                                {intakeData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? 'var(--col-deep)' : 'var(--col-secondary)'} />
                                ))}
                            </Bar>
                        </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Multilingual Stats */}
                <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] shadow-sm p-6 flex flex-col">
                    <h3 className="text-sm font-bold text-[var(--text-main)] uppercase tracking-wider mb-2 flex items-center gap-2">
                        <Languages size={16} /> Language Distribution
                    </h3>
                    <div className="flex-1 flex items-center justify-center relative">
                        <div className="w-full h-32">
                           <ResponsiveContainer>
                                <RechartsPieChart>
                                    <Pie 
                                      data={languageData} 
                                      innerRadius={40} 
                                      outerRadius={60} 
                                      paddingAngle={5}
                                      dataKey="value"
                                    >
                                        {languageData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }} />
                                </RechartsPieChart>
                           </ResponsiveContainer>
                        </div>
                        <div className="absolute text-center pointer-events-none">
                             <span className="text-2xl font-bold text-[var(--text-main)]">4</span>
                             <span className="block text-[8px] uppercase text-[var(--text-muted)]">Languages</span>
                        </div>
                    </div>
                    <div className="flex justify-center gap-3 text-[10px] text-[var(--text-muted)]">
                        {languageData.map(l => (
                            <span key={l.name} className="flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: l.color }}></span>
                                {l.name}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>

        {/* 4. Right Sidebar (Features & Logs) */}
        <div className="space-y-8">
            
            {/* Knowledge Graph Integrity */}
             <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] shadow-sm p-5 relative overflow-hidden">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="font-bold text-[var(--text-main)] flex items-center gap-2">
                        <Network size={18} className="text-[var(--col-primary)]" />
                        Graph Integrity
                    </h3>
                    <span className="text-[10px] bg-[var(--col-secondary)]/10 text-[var(--col-secondary)] px-2 py-1 rounded font-bold border border-[var(--col-secondary)]/20">HEALTHY</span>
                </div>
                <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-[var(--text-muted)]">Active Nodes</span>
                        <span className="font-mono font-bold text-[var(--text-main)]">4,210</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-[var(--text-muted)]">Relationship Density</span>
                        <span className="font-mono font-bold text-[var(--text-main)]">0.85</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-[var(--text-muted)]">Orphan Clusters</span>
                         <span className="font-mono font-bold text-[var(--col-warm)]">3</span>
                    </div>
                </div>
                <div className="mt-4 pt-4 border-t border-[var(--border-color)]">
                    <button className="w-full py-2 bg-[var(--bg-main)] border border-[var(--border-color)] rounded-lg text-xs font-bold text-[var(--text-muted)] hover:text-[var(--col-deep)] hover:border-[var(--col-deep)] transition-colors">
                        Run Optimization
                    </button>
                </div>
            </div>

            {/* Privacy & Consent Engine */}
            <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] shadow-sm p-5">
                 <h3 className="font-bold text-[var(--text-main)] flex items-center gap-2 mb-4">
                    <Lock size={18} className="text-[var(--col-deep)]" />
                    Consent & Privacy Engine
                </h3>
                
                <div className="space-y-4">
                    <div>
                        <div className="flex justify-between text-xs mb-1">
                            <span className="text-[var(--text-muted)]">De-Identification Success</span>
                            <span className="font-bold text-[var(--col-secondary)]">100%</span>
                        </div>
                        <div className="w-full bg-[var(--bg-main)] h-1.5 rounded-full overflow-hidden">
                            <div className="h-full bg-[var(--col-secondary)] w-full"></div>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between text-xs mb-1">
                            <span className="text-[var(--text-muted)]">Consent Verification Ratio</span>
                            <span className="font-bold text-[var(--col-primary)]">99.4%</span>
                        </div>
                        <div className="w-full bg-[var(--bg-main)] h-1.5 rounded-full overflow-hidden">
                            <div className="h-full bg-[var(--col-primary)] w-[99.4%]"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Security Log Terminal */}
            <div className="bg-[var(--bg-main)] rounded-xl border border-[var(--border-color)] shadow-inner overflow-hidden font-mono text-xs">
                <div className="p-3 bg-[var(--bg-card)] border-b border-[var(--border-color)] flex justify-between items-center">
                    <span className="font-bold text-[var(--text-muted)] flex items-center gap-2"><FileCode size={14} /> SECURITY AUDIT LIVE</span>
                    <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500"></div>
                    </div>
                </div>
                <div className="p-4 space-y-3 max-h-48 overflow-y-auto custom-scrollbar">
                    {logs.map(log => (
                        <div key={log.id} className="flex gap-3 items-start opacity-90 hover:opacity-100 transition-opacity">
                            <span className="text-[var(--text-muted)] shrink-0">[{log.timestamp}]</span>
                            <div className="flex-1">
                                <span className={
                                    log.severity === 'high' ? 'text-red-400 font-bold' : 
                                    log.severity === 'medium' ? 'text-[var(--col-warm)]' : 'text-[var(--col-primary)]'
                                }>{log.event}</span>
                                <span className="block text-[var(--text-muted)] opacity-50">Src: {log.ip}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Verification Queue (Compact) */}
             <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] shadow-sm overflow-hidden">
                <div className="p-3 border-b border-[var(--border-color)] flex justify-between items-center bg-[var(--bg-main)]/30">
                    <h3 className="font-bold text-[var(--text-main)] text-sm flex items-center gap-2">
                        <Users size={16} /> Pending Access
                    </h3>
                    <span className="bg-[var(--col-deep)] text-white text-[10px] px-1.5 py-0.5 rounded-full">{pendingUsers.length}</span>
                </div>
                <div className="divide-y divide-[var(--border-color)]">
                     {pendingUsers.map(user => (
                        <div key={user.id} className="p-3 hover:bg-[var(--bg-main)]/50 transition-colors flex justify-between items-center">
                            <div>
                                <p className="font-semibold text-xs text-[var(--text-main)]">{user.name}</p>
                                <span className="text-[10px] uppercase text-[var(--text-muted)]">{user.role}</span>
                            </div>
                            <div className="flex gap-1">
                                <button onClick={() => handleVerifyUser(user.id, 'verify')} className="p-1.5 bg-[var(--col-secondary)]/10 text-[var(--col-secondary)] rounded hover:bg-[var(--col-secondary)] hover:text-white transition-colors"><CheckCircle size={14} /></button>
                                <button onClick={() => handleVerifyUser(user.id, 'reject')} className="p-1.5 bg-[var(--col-warm)]/10 text-[var(--col-warm)] rounded hover:bg-[var(--col-warm)] hover:text-white transition-colors"><XCircle size={14} /></button>
                            </div>
                        </div>
                     ))}
                </div>
             </div>

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
