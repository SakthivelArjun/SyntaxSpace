import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProjectProvider } from './context/ProjectContext';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import Playground from './pages/Playground';
import Projects from './pages/Projects';
import Auth from './pages/Auth';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <ProjectProvider>
            <Toaster position="top-right" />

          <Routes>
            <Route path="/auth" element={<Auth />} />
            
            {/* Protected Routes */}
            <Route path="/" element={
              <ProtectedRoute>
                <Playground />
              </ProtectedRoute>
            } />
            <Route path="/projects" element={
              <ProtectedRoute>
                <Projects />
              </ProtectedRoute>
            } />
            
            {/* Project Workspace (Auto-determines if owner or public viewer) */}
            <Route path="/project/:id" element={<Playground />} />
            
            <Route path="*" element={
              <div className="h-screen flex items-center justify-center bg-slate-950 text-white font-black text-3xl uppercase tracking-tighter">
                404 - Space Not Found
              </div>
            } />
          </Routes>
          </ProjectProvider>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
