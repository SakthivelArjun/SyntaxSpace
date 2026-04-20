import React from 'react';
import { Files, Search, Box, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

type ActivityTab = 'explorer' | 'search' | 'modules' | 'settings';

interface ActivityBarProps {
  activeTab: ActivityTab;
  setActiveTab: (tab: ActivityTab) => void;
  isSidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const ActivityBar: React.FC<ActivityBarProps> = ({ 
  activeTab, 
  setActiveTab, 
  isSidebarOpen, 
  setSidebarOpen 
}) => {
  const { user, signOut } = useAuth();

  const handleTabClick = (tab: ActivityTab) => {
    if (activeTab === tab && isSidebarOpen) {
      setSidebarOpen(false);
    } else {
      setActiveTab(tab);
      setSidebarOpen(true);
    }
  };

  const tabs = [
    { id: 'explorer', icon: <Files size={24} />, label: 'Explorer' },
    { id: 'search', icon: <Search size={24} />, label: 'Search' },
    { id: 'modules', icon: <Box size={24} />, label: 'Modules' },
  ] as const;

  return (
    <aside className="w-14 flex flex-col items-center bg-[#111114] border-r border-white/5 py-4 z-50 shrink-0">
      <div className="flex flex-col gap-4 w-full px-2">
        {tabs.map((tab) => (
          <ActivityIcon 
            key={tab.id}
            active={activeTab === tab.id && isSidebarOpen}
            onClick={() => handleTabClick(tab.id as ActivityTab)}
            icon={tab.icon}
            label={tab.label}
          />
        ))}
      </div>

      <div className="mt-auto flex flex-col gap-4 w-full px-2">
        <ActivityIcon 
          active={activeTab === 'settings' && isSidebarOpen}
          onClick={() => handleTabClick('settings')}
          icon={<Settings size={24} />}
          label="Settings"
        />
        <div className="h-px bg-white/5 mx-2" />
        <div className="relative group">
          <button className="w-full aspect-square flex items-center justify-center rounded-lg text-slate-500 hover:text-white transition-all group-hover:bg-white/5">
             <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-[10px] font-black text-white shadow-xl shadow-blue-500/10">
                {user?.email?.[0].toUpperCase() || 'G'}
             </div>
          </button>
          <div className="absolute left-14 bottom-0 hidden group-hover:flex flex-col bg-slate-900 border border-white/5 rounded-xl p-2 w-48 shadow-2xl z-50">
             <div className="px-3 py-2 border-b border-white/5 mb-2">
                <p className="text-[11px] font-black text-white truncate">{user?.email || 'Guest User'}</p>
             </div>
             <button onClick={() => signOut()} className="flex items-center gap-2 px-3 py-2 text-[10px] font-black uppercase text-red-500 hover:bg-red-500/10 rounded-lg transition-all">
                <LogOut size={14} /> Log Out
             </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

const ActivityIcon = ({ active, onClick, icon, label }: { 
  active: boolean, 
  onClick: () => void, 
  icon: React.ReactNode, 
  label: string 
}) => (
  <button
    onClick={onClick}
    className={clsx(
      'relative w-full aspect-square flex items-center justify-center rounded-lg transition-all group',
      active ? 'text-white bg-white/5 shadow-inner' : 'text-slate-500 hover:text-slate-300'
    )}
    title={label}
  >
    {active && (
      <motion.div 
        layoutId="active-nav"
        className="absolute left-[-8px] w-0.5 h-6 bg-blue-500 rounded-r-full shadow-[0_0_8px_rgba(59,130,246,0.5)]" 
      />
    )}
    {icon}
    <span className="absolute left-14 hidden group-hover:block bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg border border-white/5 whitespace-nowrap shadow-2xl z-50">
       {label}
    </span>
  </button>
);
