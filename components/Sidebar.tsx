
import React from 'react';
import { LayoutDashboard, FileText, Activity, Network, MessageSquare, Sun, Moon, LogOut, ShieldAlert } from 'lucide-react';
import { UserRole } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  userRole: UserRole;
  userName: string;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, theme, toggleTheme, userRole, userName, onLogout }) => {
  
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'admin_panel', label: 'Command Center', icon: ShieldAlert, hidden: userRole !== 'Admin' }, // Only for Admin
    { id: 'intake', label: 'Case Upload', icon: FileText, hidden: userRole === 'Patient' }, 
    { id: 'graph', label: 'Knowledge Graph', icon: Network },
    { id: 'analytics', label: 'Research Analytics', icon: Activity, hidden: userRole === 'Patient' },
    { id: 'assistant', label: 'Clinicox AI', icon: MessageSquare },
  ].filter(item => !item.hidden);

  return (
    <div className="w-64 h-screen flex flex-col flex-shrink-0 transition-all duration-300 fixed left-0 top-0 z-20 bg-[var(--sidebar-bg)] text-[var(--sidebar-text)] shadow-xl border-r border-[var(--border-color)]">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-[var(--sidebar-bg)] bg-[var(--col-primary)] shadow-lg shadow-[var(--col-primary)]/20">
          CX
        </div>
        <div>
          <span className="text-lg font-bold tracking-tight block text-[var(--sidebar-text)]">Clinicox</span>
          <span className="text-[10px] uppercase tracking-wider opacity-60">Integrative Net</span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? 'bg-[var(--col-primary)] text-[var(--sidebar-bg)] shadow-md'
                  : 'text-[var(--text-muted)] hover:bg-[var(--bg-main)]/10 hover:text-[var(--sidebar-text)]'
              }`}
            >
              <Icon size={18} className={isActive ? 'text-[var(--sidebar-bg)]' : 'group-hover:text-[var(--col-primary)]'} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[var(--border-color)] space-y-2">
        <div 
          onClick={toggleTheme}
          className="flex items-center justify-between px-4 py-3 rounded-lg bg-[var(--bg-main)]/10 hover:bg-[var(--bg-main)]/20 cursor-pointer transition-colors border border-[var(--border-color)]/20"
        >
          <div className="flex items-center gap-3 text-sm text-[var(--sidebar-text)]">
            {theme === 'light' ? <Sun size={18} className="text-[var(--col-warm)]" /> : <Moon size={18} className="text-[var(--col-primary)]" />}
            <span>{theme === 'light' ? 'Light Mode' : 'Dark Mode'}</span>
          </div>
        </div>

        <div className="relative group">
            <div className="flex items-center gap-3 px-4 py-2 text-[var(--text-muted)] hover:text-[var(--sidebar-text)] cursor-pointer transition-colors mt-2 rounded-lg hover:bg-[var(--bg-main)]/10">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-sm ${
                userRole === 'Doctor' ? 'bg-[var(--col-deep)]' :
                userRole === 'Researcher' ? 'bg-[var(--col-primary)]' :
                userRole === 'Patient' ? 'bg-[var(--col-secondary)]' :
                'bg-gray-500'
            }`}>
                {userName.charAt(0)}
            </div>
            <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium truncate text-[var(--sidebar-text)]">{userName}</p>
                <p className="text-xs opacity-50 truncate">{userRole}</p>
            </div>
            </div>
            
            {/* Logout Tooltip/Button */}
            <button 
                onClick={onLogout}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full hover:bg-red-500/20 text-[var(--text-muted)] hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                title="Logout"
            >
                <LogOut size={16} />
            </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
