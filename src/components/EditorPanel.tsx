import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { useProject } from '../context/ProjectContext';
import { useTheme } from '../context/ThemeContext';
import { FileCode, FileJson, FileType, Settings2, Globe, Lock } from 'lucide-react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

type Language = 'html' | 'css' | 'javascript';

export const EditorPanel: React.FC = () => {
  const { currentProject, updateProject } = useProject();
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<Language>('html');

  if (!currentProject) return null;

  const handleEditorChange = (value: string | undefined) => {
    if (!value) return;
    const key = activeTab === 'javascript' ? 'js' : activeTab;
    updateProject(currentProject.id, { [key]: value });
  };

  const tabs = [
    { id: 'html', label: 'index.html', icon: <FileType size={14} />, color: 'text-orange-500' },
    { id: 'css', label: 'styles.css', icon: <FileCode size={14} />, color: 'text-blue-500' },
    { id: 'javascript', label: 'script.js', icon: <FileJson size={14} />, color: 'text-yellow-500' },
  ] as const;

  return (
    <div className="h-full flex flex-col bg-white dark:bg-[#1e1e1e] overflow-hidden">
      <div className="flex items-center justify-between bg-[#f8f9fa] dark:bg-slate-950 border-b border-slate-200 dark:border-white/5">
        <div className="flex overflow-x-auto no-scrollbar">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Language)}
              className={clsx(
                'flex items-center gap-2 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider transition-all min-w-[120px] border-r border-slate-200 dark:border-white/5',
                activeTab === tab.id
                  ? 'bg-white dark:bg-[#1e1e1e] text-slate-900 dark:text-white border-b-2 border-b-blue-500 shadow-xl'
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-white/5'
              )}
            >
              <span className={clsx(tab.color, "shrink-0")}>{tab.icon}</span>
              <span className="truncate">{tab.label}</span>
            </motion.button>
          ))}
        </div>
        
        <div className="flex items-center gap-2 px-3">
          <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-slate-200 dark:bg-black/20 border border-slate-300 dark:border-white/5 text-[9px] font-black uppercase tracking-widest text-slate-600">
             {currentProject.is_public ? <Globe size={10} className="text-blue-500" /> : <Lock size={10} />}
             {currentProject.is_public ? 'Public' : 'Private'}
          </div>
          <button className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
            <Settings2 size={14} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden relative">
        <Editor
          height="100%"
          language={activeTab}
          value={currentProject[activeTab === 'javascript' ? 'js' : activeTab] as string}
          theme={theme === 'dark' ? 'vs-dark' : 'light'}
          onChange={handleEditorChange}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily: "'Fira Code', 'Courier New', monospace",
            wordWrap: 'on',
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            padding: { top: 16 },
            lineNumbersMinChars: 3,
            glyphMargin: false,
            folding: true,
            lineDecorationsWidth: 10,
          }}
        />
      </div>
    </div>
  );
};
