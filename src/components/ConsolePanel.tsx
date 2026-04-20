import React from 'react';
import { useProject } from '../context/ProjectContext';
import { Terminal, Trash2, ChevronRight, AlertCircle, AlertTriangle } from 'lucide-react';
import { clsx } from 'clsx';

export const ConsolePanel: React.FC = () => {
  const { logs, clearLogs } = useProject();

  const getLogIcon = (type: string) => {
    switch (type) {
      case 'error': return <AlertCircle size={12} className="text-red-500" />;
      case 'warn': return <AlertTriangle size={12} className="text-yellow-500" />;
      default: return <ChevronRight size={12} className="text-slate-400" />;
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-50 dark:bg-[#0b1121] text-slate-900 dark:text-slate-100 border-t border-slate-200 dark:border-white/5 shadow-2xl relative z-10">
      <div className="flex items-center justify-between px-4 py-2 bg-white dark:bg-[#0b1121]/50 border-b border-slate-200 dark:border-white/5">
        <div className="flex items-center gap-3">
          <Terminal size={14} className="text-blue-500" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 dark:text-slate-500">Live Console</span>
          <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-[9px] font-black text-blue-500 border border-blue-500/20">
            {logs.length}
          </span>
        </div>
        <button
          onClick={clearLogs}
          className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/5 rounded-lg transition-all"
          title="Clear Console"
        >
          <Trash2 size={12} />
        </button>
      </div>

      <div className="flex-1 overflow-auto font-mono text-[11px] custom-scrollbar">
        {logs.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-700 opacity-50">
            <Terminal size={24} className="mb-2" />
            <span className="text-[9px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-800">No output detected</span>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-white/5">
            {logs.map((log, index) => (
              <div 
                key={index}
                className={clsx(
                  'flex items-start gap-4 px-6 py-2.5 group hover:bg-slate-200/50 dark:hover:bg-white/5 transition-colors',
                  log.type === 'error' && 'bg-red-500/5',
                  log.type === 'warn' && 'bg-yellow-500/5'
                )}
              >
                <div className="mt-1 shrink-0">{getLogIcon(log.type)}</div>
                <div className={clsx(
                   "flex-1 whitespace-pre-wrap break-all font-bold tracking-tight",
                   log.type === 'error' ? 'text-red-500 dark:text-red-400' : log.type === 'warn' ? 'text-yellow-600 dark:text-yellow-400' : 'text-slate-700 dark:text-slate-300'
                )}>
                  {log.content}
                </div>
                <div className="text-[9px] font-black text-slate-400 dark:text-slate-600 opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap">
                  {new Date(log.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
