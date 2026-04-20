import React, { useState } from 'react';
import { Play, Save, Share2, CheckCircle2, Download, LogOut, Globe, Lock, Sun, Moon } from 'lucide-react';
import { useProject } from '../context/ProjectContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNavigate, Link } from 'react-router-dom';
import JSZip from 'jszip';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';

interface NavbarProps {
  isPublicView?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ isPublicView }) => {
  const { currentProject, isSaving, hasUnsavedChanges, saveCurrentProject, updateProject } = useProject();
  const { user, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const handleSave = async () => {
    if (currentProject) {
      await saveCurrentProject();
      toast.success('Saved to cloud');
    }
  };

  const handleShare = () => {
    if (currentProject) {
      const url = `${window.location.origin}/project/${currentProject.id}`;
      navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success('Share link copied!');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = async () => {
    if (!currentProject) return;
    const zip = new JSZip();
    zip.file('index.html', currentProject.html);
    zip.file('style.css', currentProject.css);
    zip.file('script.js', currentProject.js);

    const content = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(content);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentProject.title.replace(/\s+/g, '-').toLowerCase()}.zip`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/auth');
  };

  return (
    <nav className="h-14 bg-white dark:bg-[#0b1121] border-b border-slate-200 dark:border-white/5 px-6 flex items-center justify-between z-50">
      <div className="flex items-center gap-4">
        <Link to="/projects" className="flex items-center gap-3 group">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="w-9 h-9 flex items-center justify-center overflow-hidden rounded-full border-2 border-slate-200 dark:border-white/10 shadow-lg bg-slate-900"
          >
            <img src="/favicon.png" alt="Logo" className="w-full h-full object-cover" />
          </motion.div>
          <div className="hidden sm:block">
            <h1 className="text-sm font-black text-slate-900 dark:text-white tracking-tighter uppercase italic">SyntaxSpace</h1>
          </div>
        </Link>
      </div>

      {!isPublicView && (
        <div className="flex items-center gap-2 bg-slate-200 dark:bg-black/20 p-1 rounded-xl border border-slate-300 dark:border-white/5">
          <input
            type="text"
            value={currentProject?.title || ''}
            onChange={(e) => currentProject && updateProject(currentProject.id, { title: e.target.value })}
            className="bg-transparent border-none rounded-lg px-4 py-1.5 text-xs font-bold focus:ring-0 outline-none w-48 text-slate-900 dark:text-slate-200"
            placeholder="Project Title"
          />
          <div className="flex items-center gap-2 px-3 border-l border-slate-300 dark:border-white/10">
             <button 
               onClick={() => currentProject && updateProject(currentProject.id, { is_public: !currentProject.is_public })}
               className={`p-1.5 rounded-lg transition-all ${currentProject?.is_public ? 'text-blue-500 bg-blue-500/10' : 'text-slate-500 dark:text-slate-600 hover:text-slate-900 dark:hover:text-white'}`}
               title={currentProject?.is_public ? "Public Access Active" : "Private Access"}
             >
               {currentProject?.is_public ? <Globe size={14} /> : <Lock size={14} />}
             </button>
            <AnimatePresence mode="wait">
              {isSaving ? (
                <motion.div key="saving" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-[9px] text-blue-500 font-black uppercase tracking-tighter">
                  Syncing...
                </motion.div>
              ) : hasUnsavedChanges ? (
                <motion.div key="draft" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[9px] text-orange-500 font-black uppercase tracking-tighter">
                  Draft
                </motion.div>
              ) : (
                <motion.div key="saved" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[9px] text-slate-500 dark:text-slate-600 font-bold uppercase tracking-tighter">
                  Saved
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      <div className="flex items-center gap-3">
        {!isPublicView && (
          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-white/5 p-1 rounded-lg border border-slate-200 dark:border-white/5">
            <NavButton onClick={handleSave} icon={<Save size={16} />} label="Save" />
            <NavButton onClick={handleShare} icon={copied ? <CheckCircle2 size={16} className="text-green-500" /> : <Share2 size={16} />} label="Share" />
            <NavButton onClick={handleDownload} icon={<Download size={16} />} label="Export" />
          </div>
        )}
        
        {user && (
           <div className="flex items-center gap-2">
             <button
               onClick={handleSignOut}
               className="p-2 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-red-500/10 text-slate-500 dark:text-slate-400 hover:text-red-500 transition-all border border-slate-200 dark:border-white/5"
               title="Sign Out"
             >
               <LogOut size={18} />
             </button>
             
             <Link
               to="/projects"
               className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white text-[12px] font-bold shadow-lg border-2 border-slate-200 dark:border-slate-700 hover:scale-105 transition-transform"
               title="View Profile"
             >
               {user.email?.[0].toUpperCase() || 'U'}
             </Link>
           </div>
        )}

        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all border border-slate-200 dark:border-white/5"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <motion.button 
          id="run-btn"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-2 px-6 py-2 rounded-xl bg-blue-600 text-white text-xs font-black uppercase italic tracking-widest shadow-lg shadow-blue-500/20 active:scale-95 transition-all"
        >
          <Play size={14} fill="currentColor" />
          Run
        </motion.button>
      </div>
    </nav>
  );
};

const NavButton = ({ onClick, icon, label }: { onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button
    onClick={onClick}
    className="flex items-center gap-2 px-3 py-1.5 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all hover:bg-slate-200 dark:hover:bg-white/5"
  >
    {icon}
    <span className="hidden lg:block text-[11px] font-bold uppercase tracking-wider">{label}</span>
  </button>
);
