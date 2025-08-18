import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import { useAuth } from '../../contexts/AuthContext';

const AdminNavigation = ({ isCollapsed = false, onToggleCollapse, activeTab, setActiveTab }) => {
  const [expandedSections, setExpandedSections] = useState({
    content: true,
    users: false,
    analytics: false,
    settings: false
  });
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut } = useAuth();

  const navigationSections = [
    {
      id: 'overview',
      label: 'Overview',
      icon: 'LayoutDashboard',
      items: [
        { label: 'Dashboard', tab: 'dashboard', icon: 'Home' },
      ]
    },
    {
      id: 'content',
      label: 'Content Management',
      icon: 'FileText',
      items: [
        { label: 'Questions', tab: 'questions', icon: 'HelpCircle' },
        { label: 'Blog Posts', tab: 'blog', icon: 'BookOpen' },
        { label: 'Pending Approval', tab: 'moderation', icon: 'Clock' },
        { label: 'User Questions', tab: 'user-questions', icon: 'MessageSquare' },
      ]
    },
    {
      id: 'users',
      label: 'User Management',
      icon: 'Users',
      items: [
        { label: 'All Users', tab: 'users', icon: 'User' },
      ]
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: 'BarChart3',
      items: [
        { label: 'Site Analytics', tab: 'dashboard', icon: 'TrendingUp' },
      ]
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: 'Settings',
      items: [
        { label: 'Site Settings', tab: 'settings', icon: 'Cog' },
      ]
    }
  ];

  const toggleSection = (sectionId) => {
    if (isCollapsed) return;
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev?.[sectionId]
    }));
  };

  const isActiveItem = (item) => item?.tab === activeTab;
  const isActiveSection = (items) => items?.some(isActiveItem);

  return (
    <aside className={`fixed left-0 top-20 bottom-0 z-999 bg-card border-r border-border transition-all duration-300 ease-in-out ${
      isCollapsed ? 'w-16' : 'w-64'
    }`}>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          {!isCollapsed && (
            <h2 className="text-lg font-semibold text-foreground">Admin Panel</h2>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleCollapse}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <Icon name={isCollapsed ? "ChevronRight" : "ChevronLeft"} size={20} />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-2">
          <div className="space-y-2">
            {navigationSections?.map((section) => (
              <div key={section?.id} className="space-y-1">
                {/* Section Header */}
                <button
                  onClick={() => toggleSection(section?.id)}
                  className={`w-full flex items-center justify-between p-2 rounded-lg transition-smooth focus-ring ${
                    isActiveSection(section?.items)
                      ? 'bg-primary/10 text-primary' :'text-text-secondary hover:text-foreground hover:bg-muted'
                  }`}
                  disabled={isCollapsed && section?.items?.length > 1}
                >
                  <div className="flex items-center space-x-3">
                    <Icon 
                      name={section?.icon} 
                      size={20} 
                      className={isActiveSection(section?.items) ? 'text-primary' : 'text-text-secondary'} 
                    />
                    {!isCollapsed && (
                      <span className="font-medium text-sm">{section?.label}</span>
                    )}
                  </div>
                  {!isCollapsed && section?.items?.length > 1 && (
                    <Icon 
                      name="ChevronDown" 
                      size={16} 
                      className={`transition-transform ${
                        expandedSections?.[section?.id] ? 'rotate-180' : ''
                      }`} 
                    />
                  )}
                </button>

                {/* Section Items */}
                {(!isCollapsed && (expandedSections?.[section?.id] || section?.items?.length === 1)) && (
                  <div className="ml-4 space-y-1">
                    {section?.items?.map((item) => (
                      <button
                        key={item?.label}
                        onClick={() => setActiveTab?.(item?.tab)}
                        className={`w-full flex items-center justify-between p-2 rounded-lg transition-smooth focus-ring ${
                          isActiveItem(item)
                            ? 'bg-primary text-primary-foreground'
                            : 'text-text-secondary hover:text-foreground hover:bg-muted'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon 
                            name={item?.icon} 
                            size={18} 
                            className={isActiveItem(item) ? 'text-primary-foreground' : 'text-text-secondary'} 
                          />
                          <span className="text-sm font-medium">{item?.label}</span>
                        </div>
                        {item?.badge && (
                          <span className="px-2 py-1 text-xs font-medium bg-warning text-warning-foreground rounded-full">
                            {item?.badge}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                )}

                {/* Collapsed tooltips */}
                {isCollapsed && section?.items?.length === 1 && (
                  <Link
                    to={section?.items?.[0]?.path}
                    className={`block p-2 rounded-lg transition-smooth focus-ring ${
                      isActivePath(section?.items?.[0]?.path)
                        ? 'bg-primary text-primary-foreground'
                        : 'text-text-secondary hover:text-foreground hover:bg-muted'
                    }`}
                    title={section?.label}
                  >
                    <Icon 
                      name={section?.icon} 
                      size={20} 
                      className={isActivePath(section?.items?.[0]?.path) ? 'text-primary-foreground' : 'text-text-secondary'} 
                    />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border">
          {!isCollapsed ? (
            <div className="space-y-2">
              <div className="flex items-center space-x-3 p-2 bg-muted rounded-lg">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="Shield" size={16} color="white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">Admin User</p>
                  <p className="text-xs text-text-secondary">System Administrator</p>
                </div>
              </div>
              <Link to="/landing-page">
                <Button variant="ghost" fullWidth iconName="ArrowLeft" iconPosition="left" size="sm">Back to Site</Button>
              </Link>
              <Button
                variant="danger"
                fullWidth
                size="sm"
                onClick={async () => { await signOut(); navigate('/'); }}
              >
                Logout
              </Button>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mx-auto">
                <Icon name="Shield" size={16} color="white" />
              </div>
              <Link to="/landing-page" title="Back to Site">
                <Button variant="ghost" size="icon" className="w-full"><Icon name="ArrowLeft" size={20} /></Button>
              </Link>
              <Button title="Logout" variant="danger" size="icon" className="w-full" onClick={async () => { await signOut(); navigate('/'); }}>
                <Icon name="LogOut" size={20} />
              </Button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default AdminNavigation;