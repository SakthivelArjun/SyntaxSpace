import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';
import { toast } from 'react-hot-toast';

export interface Project {
  id: string;
  user_id: string;
  title: string;
  html: string;
  css: string;
  js: string;
  externalLibs: string[];
  is_public: boolean;
  created_at: string;
  updated_at: string;
}

interface Log {
  type: 'log' | 'error' | 'warn';
  content: string;
  timestamp: number;
}

interface ProjectContextType {
  projects: Project[];
  currentProject: Project | null;
  logs: Log[];
  loading: boolean;
  isSaving: boolean;
  hasUnsavedChanges: boolean;
  fetchProjects: () => Promise<void>;
  fetchProjectById: (id: string) => Promise<Project | null>;
  createProject: (title: string) => Promise<string | null>;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => Promise<void>;
  setCurrentProject: (project: Project | null) => void;
  saveCurrentProject: () => Promise<void>;
  addLog: (type: 'log' | 'error' | 'warn', content: string) => void;
  clearLogs: () => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [logs, setLogs] = useState<Log[]>([]);
  const [loading, setLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const lastSavedRef = useRef<string>('');

  const fetchProjects = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('updated_at', { ascending: false });

    if (error) {
      toast.error('Failed to fetch projects');
    } else {
      setProjects(data || []);
      // Initialize lastSaved state to prevent immediate auto-save
      if (currentProject) {
         lastSavedRef.current = JSON.stringify({
            html: currentProject.html,
            css: currentProject.css,
            js: currentProject.js,
            title: currentProject.title,
            is_public: currentProject.is_public,
            externalLibs: currentProject.externalLibs
         });
      }
    }
    setLoading(false);
  }, [user]);

  const fetchProjectById = async (id: string) => {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      toast.error('Project not found or private');
      return null;
    }
    return data;
  };

  const createProject = async (title: string) => {
    if (!user) return null;
    const { data, error } = await supabase
      .from('projects')
      .insert([
        { 
          user_id: user.id, 
          title,
          html: '<h1>New Project</h1>',
          css: 'body { font-family: sans-serif; }',
          js: 'console.log("Hello!");',
          externalLibs: []
        }
      ])
      .select()
      .single();

    if (error) {
      console.error(error);
      toast.error('Failed to create project');
      return null;
    }
    setProjects(prev => [data, ...prev]);
    setCurrentProject(data);
    return data.id;
  };

  const saveCurrentProject = useCallback(async () => {
    if (!currentProject || !user || !hasUnsavedChanges) return;
    
    setIsSaving(true);
    const { error } = await supabase
      .from('projects')
      .update({
        html: currentProject.html,
        css: currentProject.css,
        js: currentProject.js,
        externalLibs: currentProject.externalLibs,
        title: currentProject.title,
        is_public: currentProject.is_public,
        updated_at: new Date().toISOString()
      })
      .eq('id', currentProject.id);

    if (error) {
       console.error('Auto-save error:', error);
       toast.error('Cloud Sync Failed');
    } else {
       setHasUnsavedChanges(false);
       lastSavedRef.current = JSON.stringify({
          html: currentProject.html,
          css: currentProject.css,
          js: currentProject.js,
          title: currentProject.title,
          is_public: currentProject.is_public,
          externalLibs: currentProject.externalLibs
       });
    }
    setIsSaving(false);
  }, [currentProject, user, hasUnsavedChanges]);

  // 1-minute Auto-save interval
  useEffect(() => {
    const interval = setInterval(() => {
      if (hasUnsavedChanges) {
        console.log('Performing scheduled 1-minute auto-save...');
        saveCurrentProject();
      }
    }, 60000); // 60 seconds

    return () => clearInterval(interval);
  }, [hasUnsavedChanges, saveCurrentProject]);

  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    if (currentProject?.id === id) {
      setCurrentProject(prev => prev ? { ...prev, ...updates } : null);
      setHasUnsavedChanges(true);
    }
  };

  const deleteProject = async (id: string) => {
    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id);

    if (error) {
      toast.error('Failed to delete project');
    } else {
      setProjects(prev => prev.filter(p => p.id !== id));
      if (currentProject?.id === id) setCurrentProject(null);
      toast.success('Project deleted');
    }
  };

  const addLog = (type: 'log' | 'error' | 'warn', content: string) => {
    setLogs(prev => [...prev, { type, content, timestamp: Date.now() }]);
  };

  const clearLogs = () => setLogs([]);

  // Auto-fetch projects when user changes
  useEffect(() => {
    if (user) {
      fetchProjects();
    } else {
      setProjects([]);
      setCurrentProject(null);
      setHasUnsavedChanges(false);
    }
  }, [user, fetchProjects]);

  return (
    <ProjectContext.Provider
      value={{
        projects,
        currentProject,
        logs,
        loading,
        isSaving,
        hasUnsavedChanges,
        fetchProjects,
        fetchProjectById,
        createProject,
        updateProject,
        deleteProject,
        setCurrentProject,
        saveCurrentProject,
        addLog,
        clearLogs,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
};
