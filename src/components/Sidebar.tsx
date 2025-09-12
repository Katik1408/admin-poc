import React from 'react';
import { NavLink } from 'react-router-dom';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

interface NavItem {
  path: string;
  icon: string;
  label: string;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => {
  const role = (typeof window !== 'undefined' ? localStorage.getItem('role') : null) || 'guest';
  const username = (typeof window !== 'undefined' ? localStorage.getItem('username') : null) || '';
  const displayedRole = role === 'admin' ? 'Admin' : role === 'manager' ? 'Manager' : '';
  const badgeClass = displayedRole === 'Admin' ? 'bg-primary' : displayedRole === 'Manager' ? 'bg-success' : 'bg-secondary';

  const baseItems: NavItem[] = [
    { path: '/dashboard', icon: 'bi-speedometer2', label: 'Dashboard' },
    { path: '/analytics', icon: 'bi-graph-up', label: 'Analytics' },
    { path: '/monitor', icon: 'bi-display', label: 'Monitor' },
    { path: '/settings', icon: 'bi-gear', label: 'Settings' }
  ];

  const navItems: NavItem[] = role === 'manager'
    ? baseItems.filter(i => ['dashboard', 'settings'].includes(i.path.replace('/', '')))
    : baseItems;

  return (
    <nav className={`sidebar ${collapsed ? 'collapsed' : 'expanded'}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <i className="bi bi-shield-check text-primary me-2"></i>
          <span className="nav-text">DynamoIQ</span>
          {displayedRole && (
            <>
              <span className={`badge ${badgeClass} ms-2`} style={{ fontSize: '0.7rem' }}>{displayedRole}</span>
              {username && (
                <span className="ms-2 text-muted" style={{ fontSize: '0.8rem' }}>@{username}</span>
              )}
            </>
          )}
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
