import React, { useEffect, useRef, useState } from 'react';
import { useProject } from '../context/ProjectContext';
import { generateSrcDoc } from '../utils/generateSrcDoc';
import { Maximize2, RotateCcw, Monitor, Tablet, Smartphone, ExternalLink, Play } from 'lucide-react';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';

export const PreviewPanel: React.FC = () => {
  const { currentProject } = useProject() as any; // Cast for now
  const [srcDoc, setSrcDoc] = useState('');
  const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [isLoading, setIsLoading] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (!currentProject) return;

    setIsLoading(true);
    const timeout = setTimeout(() => {
      const doc = generateSrcDoc(
        currentProject.html,
        currentProject.css,
        currentProject.js,
        currentProject.externalLibs
      );
      setSrcDoc(doc);
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timeout);
  }, [currentProject]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'CONSOLE_LOG') {
        // Handle log
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const handleRefresh = () => {
    if (iframeRef.current) {
      iframeRef.current.srcdoc = srcDoc;
      toast.success('Preview refreshed');
    }
  };

  const openInNewTab = () => {
    const newWindow = window.open();
    if (newWindow) {
      newWindow.document.write(srcDoc);
      newWindow.document.close();
    }
  };

  const viewWidths = {
    desktop: '100%',
    tablet: '768px',
    mobile: '375px',
  };

  return (
    <div className="h-full flex flex-col bg-slate-50 dark:bg-[#0b1121] text-slate-900 dark:text-slate-100 overflow-hidden relative">
      <div className="flex items-center justify-between px-4 py-2 bg-white dark:bg-[#0b1121]/50 border-b border-slate-200 dark:border-white/5">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 dark:text-slate-500">Live Preview</span>
          </div>
          <div className="flex items-center bg-slate-100 dark:bg-black/40 rounded-lg p-0.5 border border-slate-200 dark:border-white/5 shadow-inner">
            <button
              onClick={() => setViewMode('desktop')}
              className={clsx('p-1.5 rounded-md transition-all', viewMode === 'desktop' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white')}
            >
              <Monitor size={14} />
            </button>
            <button
              onClick={() => setViewMode('tablet')}
              className={clsx('p-1.5 rounded-md transition-all', viewMode === 'tablet' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white')}
            >
              <Tablet size={14} />
            </button>
            <button
              onClick={() => setViewMode('mobile')}
              className={clsx('p-1.5 rounded-md transition-all', viewMode === 'mobile' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white')}
            >
              <Smartphone size={14} />
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
           <button
            onClick={openInNewTab}
            className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/5 rounded-lg transition-all"
            title="Open in New Tab"
          >
            <ExternalLink size={14} />
          </button>
          <button
            onClick={handleRefresh}
            className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/5 rounded-lg transition-all"
            title="Reload Preview"
          >
            <RotateCcw size={14} />
          </button>
          <button className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/5 rounded-lg transition-all">
            <Maximize2 size={14} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto flex items-start justify-center bg-slate-100 dark:bg-[#0b1121]">
        <div 
          className="bg-white transition-all duration-500 overflow-hidden relative"
          style={{ width: viewWidths[viewMode], height: '100%', maxWidth: '100%' }}
        >
          <iframe
            ref={iframeRef}
            srcDoc={srcDoc}
            title="preview"
            sandbox="allow-scripts"
            className="w-full h-full border-none"
          />
          <AnimatePresence>
            {isLoading && (
               <motion.div 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 exit={{ opacity: 0 }}
                 className="absolute inset-0 bg-white/80 dark:bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-center"
               >
                 <div className="flex flex-col items-center gap-4">
                    <Play className="w-12 h-12 text-blue-500 animate-pulse fill-blue-500/10" />
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-500">Compiling Workspace</p>
                 </div>
               </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
