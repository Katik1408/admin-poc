import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Monitor from './pages/Monitor';
import Settings from './pages/Settings';
import Login from './pages/Login';

const ProtectedRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const isAuth = localStorage.getItem('auth') === 'true';
  return isAuth ? children : <Navigate to="/login" replace />;
};

const RoleRoute: React.FC<{ children: React.ReactElement; allowed: string[] }>= ({ children, allowed }) => {
  const role = localStorage.getItem('role') || 'guest';
  return allowed.includes(role) ? children : <Navigate to="/dashboard" replace />;
};

const AppShell: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const location = useLocation();
  const isLogin = location.pathname === '/login';

  const toggleSidebar = (): void => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="App">
      {!isLogin && (
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={toggleSidebar}
        />
      )}
      <main className={`main-content ${!isLogin && sidebarCollapsed ? 'sidebar-collapsed' : !isLogin ? 'sidebar-expanded' : ''}`}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/analytics" element={<ProtectedRoute><RoleRoute allowed={["admin"]}><Analytics /></RoleRoute></ProtectedRoute>} />
          <Route path="/monitor" element={<ProtectedRoute><RoleRoute allowed={["admin"]}><Monitor /></RoleRoute></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
        </Routes>
      </main>
    </div>
  );
};

const App: React.FC = () => (
  <Router>
    <AppShell />
  </Router>
);

export default App;
