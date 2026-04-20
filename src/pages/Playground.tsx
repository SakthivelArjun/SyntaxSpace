import React, { useState, useEffect } from 'react';
import Split from 'react-split';
import { EditorPanel } from '../components/EditorPanel';
import { PreviewPanel } from '../components/PreviewPanel';
import { ConsolePanel } from '../components/ConsolePanel';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { clsx } from 'clsx';
import { ChevronUp, ChevronDown, Loader2 } from 'lucide-react';
import { useParams, Navigate } from 'react-router-dom';
import { useProject } from '../context/ProjectContext';
import { useAuth } from '../context/AuthContext';

interface PlaygroundProps {
  isPublicView?: boolean;
}

const Playground: React.FC<PlaygroundProps> = ({ isPublicView: propIsPublicView = false }) => {
  const { id } = useParams();
  const { currentProject, setCurrentProject, fetchProjectById, loading } = useProject();
  const { user, loading: authLoading } = useAuth();
  const [consoleOpen, setConsoleOpen] = useState(true);

  useEffect(() => {
    if (id) {
      fetchProjectById(id).then(project => {
        if (project) setCurrentProject(project);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (authLoading || (id && loading && !currentProject)) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-slate-950">
        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
      </div>
    );
  }

  const isOwner = user && currentProject && user.id === currentProject.user_id;
  const isPublicView = propIsPublicView || (currentProject && !isOwner);

  // If public view and no project found, or private view and not logged in (handled by ProtectedRoute)
  if (!id && !user && !authLoading) {
     return <Navigate to="/auth" />;
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar isPublicView={isPublicView} />

      <div className="flex-1 flex overflow-hidden min-h-0">
        {!isPublicView && <Sidebar />}

        <main className="flex-1 overflow-hidden relative min-w-0">
          <Split
            className="flex h-full w-full"
            sizes={[50, 50]}
            minSize={200}
            gutterSize={6}
            snapOffset={30}
            dragInterval={1}
          >
            {/* Left Panel: Editors */}
            <div className="flex flex-col h-full min-w-0 bg-white dark:bg-[#1e1e1e]">
              <EditorPanel />
            </div>

            {/* Right Panel: Preview & Console */}
            <div className="flex flex-col h-full min-w-0 border-l border-slate-200 dark:border-slate-800">
              <Split
                className="flex-1 flex flex-col h-full"
                direction="vertical"
                sizes={consoleOpen ? [70, 30] : [100, 0]}
                minSize={consoleOpen ? [100, 40] : [100, 0]}
                gutterSize={6}
              >
                <div className="flex-1 min-h-0">
                  <PreviewPanel />
                </div>
                
                <div className={clsx("min-h-0 flex flex-col", !consoleOpen && "hidden")}>
                  <ConsolePanel />
                </div>
              </Split>

              {/* Console Toggle Bar */}
              <div className="h-6 bg-slate-100 dark:bg-[#252526] border-t border-slate-200 dark:border-slate-800 flex items-center justify-center relative cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                onClick={() => setConsoleOpen(!consoleOpen)}
              >
                {consoleOpen ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
                <span className="absolute left-4 text-[9px] font-bold uppercase tracking-widest text-slate-500">
                  Console Output
                </span>
              </div>
            </div>
          </Split>
        </main>
      </div>
    </div>
  );
};

export default Playground;
