import { useState } from 'react';
import { useProject } from '../context/ProjectContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Play, Plus, Globe, Lock, Trash2, LayoutGrid, List as ListIcon, Clock } from 'lucide-react';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

export const Projects = () => {
  const { projects, loading, createProject, deleteProject } = useProject();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#0b1121]">
        <div className="w-8 h-8 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  const handleCreate = async () => {
    const id = await createProject('Untitled Project');
    if (id) {
       navigate(`/project/${id}`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0b1121] text-slate-900 dark:text-slate-100 font-sans selection:bg-blue-500/30">
      
      {/* Top Header */}
      <nav className="h-16 border-b border-slate-200 dark:border-white/5 bg-white dark:bg-[#0f172a] px-8 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-900 shadow-sm">
            <img src="/favicon.png" alt="Logo" className="w-5 h-5 object-contain mix-blend-screen" />
          </div>
          <span className="font-semibold text-slate-900 dark:text-white">Dashboard</span>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={signOut}
            className="text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
          >
            Sign out
          </button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white text-xs font-bold shadow-sm">
            {user?.email?.[0].toUpperCase() || 'U'}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">Projects</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Create and manage your development environments.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center bg-slate-200/50 dark:bg-[#1e293b] p-1 rounded-lg border border-slate-200 dark:border-white/5">
              <button
                onClick={() => setViewMode('grid')}
                className={clsx(
                  "p-2 rounded-md transition-all",
                  viewMode === 'grid' ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-white shadow-sm" : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                )}
              >
                <LayoutGrid size={16} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={clsx(
                  "p-2 rounded-md transition-all",
                  viewMode === 'list' ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-white shadow-sm" : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                )}
              >
                <ListIcon size={16} />
              </button>
            </div>
            
            <button
              onClick={handleCreate}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-all shadow-sm shadow-blue-500/20 active:scale-95"
            >
              <Plus size={16} />
              New Project
            </button>
          </div>
        </div>

        {projects.length === 0 ? (
          <div className="py-24 text-center bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm">
             <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
                <Play size={24} className="text-blue-500 ml-1" />
             </div>
             <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No projects yet</h3>
             <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 max-w-sm mx-auto">Get started by creating a new web workspace. It only takes a second.</p>
             <button
                onClick={handleCreate}
                className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-2.5 rounded-lg font-medium text-sm hover:opacity-90 transition-opacity"
              >
                Create your first project
              </button>
          </div>
        ) : (
           <AnimatePresence mode="wait">
              {viewMode === 'grid' ? (
                 <motion.div 
                   key="grid"
                   initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                   className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                 >
                   {projects.map((project) => (
                     <ProjectCard 
                       key={project.id} 
                       project={project} 
                       onOpen={() => navigate(`/project/${project.id}`)}
                       onDelete={() => deleteProject(project.id)} 
                     />
                   ))}
                 </motion.div>
              ) : (
                 <motion.div 
                   key="list"
                   initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                 >
                   <ProjectList 
                     projects={projects}
                     onOpen={(project: any) => navigate(`/project/${project.id}`)}
                     onDelete={(id: string) => deleteProject(id)}
                   />
                 </motion.div>
              )}
           </AnimatePresence>
        )}
      </main>
    </div>
  );
};

const ProjectCard = ({ project, onOpen, onDelete }: any) => (
  <div
    className="group bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-white/5 rounded-xl overflow-hidden hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer flex flex-col h-[280px]"
    onClick={onOpen}
  >
    {/* Card Thumbnail */}
    <div className="h-36 bg-slate-100 dark:bg-[#0b1121] flex items-center justify-center relative overflow-hidden shrink-0 border-b border-slate-100 dark:border-white/5 dot-pattern">
        <Play size={32} className="text-slate-300 dark:text-slate-800 transition-transform group-hover:scale-110 group-hover:text-blue-500 duration-300" />
        <div className="absolute top-4 left-4 flex gap-1.5 opacity-50">
           <div className="w-2 h-2 rounded-full bg-red-500" />
           <div className="w-2 h-2 rounded-full bg-yellow-500" />
           <div className="w-2 h-2 rounded-full bg-green-500" />
        </div>
    </div>

    {/* Card Details */}
    <div className="p-5 flex-1 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-semibold text-slate-900 dark:text-white text-base truncate">{project.title}</h3>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(); }}
            className="p-1.5 text-slate-400 hover:text-red-600 bg-slate-50 dark:bg-white/5 rounded-md opacity-0 group-hover:opacity-100 transition-all hover:bg-red-50 dark:hover:bg-red-500/10"
          >
            <Trash2 size={14} />
          </button>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
           {project.is_public ? (
             <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-full font-medium">
               <Globe size={12} /> Public
             </span>
           ) : (
             <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-white/5 px-2 py-0.5 rounded-full font-medium">
               <Lock size={12} /> Private
             </span>
           )}
        </div>
      </div>
      
      <div className="flex items-center text-xs text-slate-500 dark:text-slate-500 pt-4 mt-auto">
         <Clock size={12} className="mr-1.5" />
         <span>Edited {new Date(project.updated_at).toLocaleDateString()}</span>
      </div>
    </div>
  </div>
);

const ProjectList = ({ projects, onOpen, onDelete }: any) => (
  <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-white/5 rounded-xl shadow-sm overflow-hidden">
    <table className="w-full text-left border-collapse">
      <thead className="bg-slate-50 dark:bg-[#18181b] border-b border-slate-200 dark:border-white/5">
        <tr>
          <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Project Name</th>
          <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Visibility</th>
          <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Last Edited</th>
          <th className="px-6 py-4 text-right"></th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100 dark:divide-white/5">
        {projects.map((project: any) => (
          <tr
            key={project.id}
            className="hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer transition-colors group"
            onClick={() => onOpen(project)}
          >
            <td className="px-6 py-4">
              <div className="font-medium text-slate-900 dark:text-white text-sm">{project.title}</div>
            </td>
            <td className="px-6 py-4">
               {project.is_public ? (
                 <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-1 rounded-full font-medium border border-transparent">
                   <Globe size={12} /> Public
                 </span>
               ) : (
                 <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-white/5 px-2.5 py-1 rounded-full font-medium border border-transparent">
                   <Lock size={12} /> Private
                 </span>
               )}
            </td>
            <td className="px-6 py-4">
               <div className="text-sm text-slate-500 dark:text-slate-400">
                  {new Date(project.updated_at).toLocaleDateString()}
               </div>
            </td>
            <td className="px-6 py-4 text-right opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={(e) => { e.stopPropagation(); onDelete(project.id); }}
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default Projects;
