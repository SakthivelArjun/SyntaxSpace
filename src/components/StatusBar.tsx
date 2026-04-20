import React from 'react';
import { useProject } from '../context/ProjectContext';
import { CloudOff, Loader2, GitBranch, Terminal, Eye, Globe, Lock, CheckCircle2 } from 'lucide-react';

export const StatusBar: React.FC = () => {
  const { currentProject, isSaving, hasUnsavedChanges } = useProject();

  return (
    <footer className="h-6 bg-blue-600 flex items-center justify-between px-3 text-white text-[10px] font-black uppercase tracking-widest z-50 shrink-0 select-none">
      <div className="flex items-center gap-4 h-full">
        <div className="flex items-center gap-1.5 h-full px-2 hover:bg-white/10 transition-colors cursor-pointer group">
          <GitBranch size={12} className="group-hover:rotate-12 transition-transform" />
          <span>main</span>
        </div>
        
        <div className="flex items-center gap-1.5 h-full px-2 hover:bg-white/10 transition-colors cursor-pointer">
          {isSaving ? (
            <Loader2 size={12} className="animate-spin" />
          ) : hasUnsavedChanges ? (
            <CloudOff size={12} className="text-white/70" />
          ) : (
            <CheckCircle2 size={12} className="text-white" />
          )}
          <span>{isSaving ? 'Syncing...' : hasUnsavedChanges ? 'Draft' : 'Saved'}</span>
        </div>

        {currentProject && (
          <div className="flex items-center gap-1.5 h-full px-2 border-l border-white/10">
            {currentProject.is_public ? <Globe size={11} /> : <Lock size={11} />}
            <span className="truncate max-w-[150px]">{currentProject.title}</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-4 h-full">
        <div className="flex items-center gap-1.5 h-full px-2 hover:bg-white/10 transition-colors cursor-pointer">
          <Terminal size={12} />
          <span>UTF-8</span>
        </div>
        <div className="flex items-center gap-1.5 h-full px-2 hover:bg-white/10 transition-colors cursor-pointer bg-blue-700">
           <Eye size={12} />
           <span>Live: Active</span>
        </div>
        <div className="flex items-center gap-1.5 h-full px-2 hover:bg-white/10 transition-colors cursor-pointer">
           <span className="opacity-70">Synthesized by</span>
           <span className="text-white">SyntaxSpace v4.0</span>
        </div>
      </div>
    </footer>
  );
};
