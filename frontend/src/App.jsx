import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence } from 'framer-motion';

import { AuthProvider } from './context/AuthContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';

import ProtectedRoute from './components/layout/ProtectedRoute';

import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function ThemedToaster() {
  const { dark } = useTheme();
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: dark ? '#0d1528' : '#ffffff',
          color: dark ? '#ffffff' : '#0f172a',
          border: dark ? '1px solid #1e2d4a' : '1px solid #e2e8f0',
          borderRadius: '12px',
          fontFamily: '"Inter", sans-serif',
          fontSize: '14px',
        },
      }}
    />
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <ThemedToaster />
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/project/:id" element={
                <div className="bg-dark-bg min-h-screen">
                  <ProjectDetail />
                </div>
              } />
              <Route path="/admin/login" element={<div className="bg-dark-bg"><AdminLogin /></div>} />
              <Route path="/admin/dashboard" element={
                <ProtectedRoute>
                  <div className="bg-dark-bg min-h-screen"><AdminDashboard /></div>
                </ProtectedRoute>
              } />
            </Routes>
          </AnimatePresence>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
