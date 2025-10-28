import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AuthScreen } from './components/AuthScreen';
import { Dashboard } from './components/Dashboard';
import { Sidebar } from './components/Sidebar';
import { HomePage } from './components/HomePage';
import { DataLoadingPanel } from './components/DataLoadingPanel';
import { AIRecommendations } from './components/AIRecommendations';
import { NotificationsCenter } from './components/NotificationsCenter';
import { Settings } from './components/Settings';

// Suppress ResizeObserver errors globally
if (typeof window !== 'undefined') {
  // Create a debounced ResizeObserver to prevent loop errors
  const debounce = (callback: (...args: any[]) => void, delay: number) => {
    let timeoutId: ReturnType<typeof setTimeout>;
    return (...args: any[]) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => callback(...args), delay);
    };
  };

  const OriginalResizeObserver = window.ResizeObserver;
  
  window.ResizeObserver = class ResizeObserver extends OriginalResizeObserver {
    constructor(callback: ResizeObserverCallback) {
      const debouncedCallback = debounce(callback, 20);
      super(debouncedCallback);
    }
  };

  // Also suppress any error messages about ResizeObserver
  const errorHandler = (event: ErrorEvent) => {
    if (event.message && event.message.includes('ResizeObserver loop')) {
      event.stopImmediatePropagation();
      return false;
    }
  };

  window.addEventListener('error', errorHandler);
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState({ name: 'John Doe', email: 'john@company.com' });
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Initialize theme on app load
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    
    // Always default to light mode unless user explicitly saved dark mode preference
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const handleThemeToggle = (isDark: boolean) => {
    setIsDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleLogin = (userData: { email: string; name?: string }) => {
    setUser({ 
      name: userData.name || userData.email.split('@')[0], 
      email: userData.email 
    });
    setIsAuthenticated(true);
  };

  const handleUserUpdate = (updatedUser: { name: string; email: string }) => {
    setUser(updatedUser);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('home');
  };

  if (!isAuthenticated) {
    return <AuthScreen onLogin={handleLogin} />;
  }

  const renderCurrentPage = () => {
    const pageVariants = {
      initial: { opacity: 0, y: 10 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -10 }
    };

    const pageTransition = {
      duration: 0.2,
      ease: [0.4, 0, 0.2, 1]
    };

    switch (currentPage) {
      case 'home':
        return (
          <motion.div
            key="home"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
            className="min-h-full bg-slate-50 dark:bg-[#111827]"
          >
            <HomePage user={user} onNavigate={setCurrentPage} isDarkMode={isDarkMode} />
          </motion.div>
        );
      case 'dashboard':
      case 'dashboard-financieros':
      case 'dashboard-inventarios':
      case 'dashboard-operaciones':
      case 'dashboard-ventas':
        return (
          <motion.div
            key={currentPage}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
            className="min-h-full bg-slate-50 dark:bg-[#111827]"
          >
            <Dashboard type={currentPage.split('-')[1] || 'financieros'} isDarkMode={isDarkMode} />
          </motion.div>
        );
      case 'data-loading':
        return (
          <motion.div
            key="data-loading"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
            className="min-h-full bg-slate-50 dark:bg-[#111827]"
          >
            <DataLoadingPanel isDarkMode={isDarkMode} />
          </motion.div>
        );
      case 'ai-recommendations':
        return (
          <motion.div
            key="ai-recommendations"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
            className="min-h-full bg-slate-50 dark:bg-[#111827]"
          >
            <AIRecommendations isDarkMode={isDarkMode} />
          </motion.div>
        );
      case 'notifications':
        return (
          <motion.div
            key="notifications"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
            className="min-h-full bg-slate-50 dark:bg-[#111827]"
          >
            <NotificationsCenter isDarkMode={isDarkMode} />
          </motion.div>
        );
      case 'settings':
        return (
          <motion.div
            key="settings"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
            className="min-h-full bg-slate-50 dark:bg-[#111827]"
          >
            <Settings 
              user={user} 
              onUserUpdate={handleUserUpdate}
              isDarkMode={isDarkMode}
              onThemeToggle={handleThemeToggle}
            />
          </motion.div>
        );
      default:
        return (
          <motion.div
            key="default"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
            className="min-h-full bg-slate-50 dark:bg-[#111827]"
          >
            <HomePage user={user} onNavigate={setCurrentPage} />
          </motion.div>
        );
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-[#111827] transition-colors duration-200">
      <Sidebar 
        currentPage={currentPage} 
        onNavigate={setCurrentPage}
        user={user}
        onLogout={handleLogout}
      />
      <main className="flex-1 overflow-auto bg-slate-50 dark:bg-[#111827] transition-colors duration-200">
        <AnimatePresence mode="wait">
          {renderCurrentPage()}
        </AnimatePresence>
      </main>
    </div>
  );
}