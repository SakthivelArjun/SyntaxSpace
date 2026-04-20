import React, { useState } from 'react';
import { useProject } from '../context/ProjectContext';
import { useAuth } from '../context/AuthContext';
import { Plus, Trash2, Search, Copy } from 'lucide-react';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

export const Sidebar: React.FC = () => {
  const { projects, currentProject, setCurrentProject, createProject, deleteProject, updateProject } = useProject();
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [showLibs, setShowLibs] = useState(false);
  const [newLibUrl, setNewLibUrl] = useState('');
  const navigate = useNavigate();

  const filteredProjects = projects.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));

  const handleAddLib = () => {
    if (newLibUrl && currentProject) {
      updateProject(currentProject.id, {
        externalLibs: [...currentProject.externalLibs, newLibUrl]
      });
      setNewLibUrl('');
      toast.success('Library added');
    }
  };

  const handleCreate = async () => {
    const id = await createProject('New Project');
    if (id) {
       toast.success('Project created');
       navigate('/');
    }
  };

  const handleDuplicate = async (project: any) => {
    const id = await createProject(`${project.title} (Copy)`);
    if (id) {
      await updateProject(id, {
        html: project.html,
        css: project.css,
        js: project.js,
        externalLibs: project.externalLibs
      });
      toast.success('Project duplicated');
    }
  };

  const removeLib = (url: string) => {
    if (currentProject) {
      updateProject(currentProject.id, {
        externalLibs: currentProject.externalLibs.filter(l => l !== url)
      });
    }
  };

  return (
    <aside className="w-64 h-full flex flex-col bg-slate-50 dark:bg-[#0f172a] text-slate-900 dark:text-slate-100 border-r border-slate-200 dark:border-slate-800 shrink-0 z-40">
      <div className="p-6">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleCreate}
          className="w-full flex items-center justify-center gap-2 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-xl shadow-slate-900/10 dark:shadow-white/5"
        >
          <Plus size={16} strokeWidth={3} />
          New Project
        </motion.button>
      </div>

      <div className="flex items-center px-6 mb-4">
        <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
        <span className="px-3 text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">Workspace</span>
        <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
      </div>

      <div className="flex items-center gap-4 px-6 mb-4 text-slate-400 dark:text-slate-500 font-bold uppercase text-[10px]">
        <button 
          onClick={() => setShowLibs(false)}
          className={clsx('transition-colors hover:text-slate-900 dark:hover:text-white', !showLibs && 'text-blue-500')}
        >
          Explorer
        </button>
        <button 
          onClick={() => setShowLibs(true)}
          className={clsx('transition-colors hover:text-slate-900 dark:hover:text-white', showLibs && 'text-blue-500')}
        >
          Modules
        </button>
      </div>

      <div className="flex-1 overflow-auto px-4 text-slate-900 dark:text-slate-100">
        <AnimatePresence mode="wait">
          {!showLibs ? (
            <motion.div 
              key="projects"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-1"
            >
              <div className="relative mb-4 group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" size={14} />
                <input 
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter files..."
                  className="w-full bg-slate-200/50 dark:bg-[#1e293b] border border-transparent focus:border-blue-500/50 rounded-lg pl-9 pr-3 py-2 text-[11px] outline-none text-slate-900 dark:text-white transition-all font-bold placeholder:text-slate-400 dark:placeholder:text-slate-500"
                />
              </div>

              {filteredProjects.map((project) => (
                <ProjectItem 
                  key={project.id}
                  project={project}
                  isActive={currentProject?.id === project.id}
                  onSelect={() => setCurrentProject(project)}
                  onDelete={() => deleteProject(project.id)}
                  onDuplicate={() => handleDuplicate(project)}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="libs"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="space-y-6"
            >
              <div className="space-y-3 p-2">
                <label className="text-[9px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-wider">External Assets</label>
                <div className="flex gap-2">
                  <input 
                    type="text"
                    value={newLibUrl}
                    onChange={(e) => setNewLibUrl(e.target.value)}
                    placeholder="CDN Link (JS/CSS)..."
                    className="flex-1 bg-slate-200/50 dark:bg-[#1e293b] border border-transparent rounded-lg px-3 py-2 text-[10px] outline-none text-slate-900 dark:text-white transition-all"
                  />
                  <button 
                    onClick={handleAddLib}
                    className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div className="space-y-2 p-2">
                <label className="text-[9px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-wider">Active Dependencies</label>
                <div className="space-y-1">
                  {currentProject?.externalLibs.map((lib, i) => (
                    <div key={i} className="flex items-center justify-between p-2.5 bg-slate-200/50 dark:bg-[#1e293b] hover:bg-slate-300/50 dark:hover:bg-[#334155] rounded-lg text-[10px] text-slate-700 dark:text-slate-300 border border-transparent group transition-all">
                      <span className="truncate max-w-[140px] font-bold">{lib.split('/').pop()}</span>
                      <button 
                        onClick={() => removeLib(lib)}
                        className="p-1 text-slate-400 dark:text-slate-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-6 mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1121]">
        <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-[#1e293b] rounded-xl border border-slate-200 dark:border-transparent">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white text-[10px] font-black shadow-lg">
             {user?.email?.[0].toUpperCase() || 'G'}
          </div>
          <div className="overflow-hidden">
            <p className="text-[11px] font-black text-slate-900 dark:text-white truncate">{user?.email?.split('@')[0] || 'Guest User'}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

const ProjectItem = ({ project, isActive, onSelect, onDelete, onDuplicate }: any) => (
  <div
    onClick={onSelect}
    className={clsx(
      'group relative flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all border mb-1',
      isActive 
        ? 'bg-blue-50 dark:bg-[#1e293b] border-blue-200 dark:border-blue-500/20 text-blue-600 dark:text-blue-500 shadow-xl' 
        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-[#1e293b] hover:text-slate-900 dark:hover:text-white border-transparent'
    )}
  >
    <div className="flex items-center gap-3 overflow-hidden">
      <div className={clsx("w-1.5 h-1.5 rounded-full shrink-0", isActive ? "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" : "bg-slate-400 dark:bg-slate-600")} />
      <span className="truncate text-[11px] font-bold tracking-tight">{project.title}</span>
    </div>
    
    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
      <button 
        onClick={(e) => { e.stopPropagation(); onDuplicate(); }}
        className="p-1.5 hover:bg-slate-300 dark:hover:bg-slate-700 rounded-md transition-colors text-slate-600 dark:text-white"
        title="Duplicate"
      >
        <Copy size={12} />
      </button>
      <button 
        onClick={(e) => { e.stopPropagation(); onDelete(); }}
        className="p-1.5 hover:bg-red-500/10 dark:hover:bg-red-500/20 text-slate-500 dark:text-slate-400 hover:text-red-500 rounded-md transition-colors"
        title="Delete"
      >
        <Trash2 size={12} />
      </button>
    </div>
  </div>
);
