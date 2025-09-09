import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const Sidebar = ({ collapsed, onToggle }) => {
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', icon: 'bi-speedometer2', label: 'Dashboard' },
    { path: '/analytics', icon: 'bi-graph-up', label: 'Analytics' },
    { path: '/monitor', icon: 'bi-display', label: 'Monitor' },
    { path: '/settings', icon: 'bi-gear', label: 'Settings' }
  ];

  return (
    <nav className={`sidebar bg-white ${collapsed ? 'collapsed' : 'expanded'}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <i className="bi bi-shield-check text-primary me-2"></i>
          <span className="nav-text">AdminPro</span>
        </div>
        <button 
          className="sidebar-toggle"
          onClick={onToggle}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <i className={`bi ${collapsed ? 'bi-chevron-right' : 'bi-chevron-left'}`}></i>
        </button>
      </div>
      
      <ul className="sidebar-nav">
        {navItems.map((item) => (
          <li key={item.path} className="nav-item">
            <NavLink
              to={item.path}
              className={({ isActive }) => 
                `nav-link ${isActive ? 'active' : ''}`
              }
              title={collapsed ? item.label : ''}
            >
              <i className={`${item.icon}`}></i>
              <span className="nav-text">{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Sidebar;
