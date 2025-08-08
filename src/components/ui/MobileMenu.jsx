import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const MobileMenu = ({ 
  isOpen, 
  onClose, 
  navigation = [], 
  user, 
  userProfile,
  currentPath = '',
  onSignOut
}) => {
  // Handle escape key and prevent body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      
      const handleEscape = (e) => {
        if (e?.key === 'Escape') {
          onClose();
        }
      };
      
      document.addEventListener('keydown', handleEscape);
      
      return () => {
        document.body.style.overflow = 'unset';
        document.removeEventListener('keydown', handleEscape);
      };
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen, onClose]);

  const isActivePath = (path) => {
    return currentPath === path;
  };

  const isAuthenticated = !!user;
  if (!isOpen) return null;

  return (
    <div className="md:hidden">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-1100 transition-modal"
        onClick={onClose}
        aria-hidden="true"
      />
      {/* Menu Panel */}
      <div 
        className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-card border-l border-border z-1100 transform transition-modal ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg">
                <Icon name="Database" size={18} color="white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-foreground leading-tight">
                  DataEngineers
                </span>
                <span className="text-xs font-medium text-primary leading-tight">
                  Hub
                </span>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              aria-label="Close menu"
            >
              <Icon name="X" size={24} />
            </Button>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 px-6 py-4 space-y-2">
            {navigation?.map((item) => (
              <Link
                key={item?.href}
                to={item?.href}
                onClick={onClose}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-smooth focus-ring ${
                  isActivePath(item?.href)
                    ? 'bg-primary/10 text-primary border border-primary/20' :'text-text-secondary hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon 
                  name={getIconForPath(item?.href)} 
                  size={20} 
                  className={isActivePath(item?.href) ? 'text-primary' : 'text-text-secondary'} 
                />
                <span className="font-medium">{item?.name}</span>
                {isActivePath(item?.href) && (
                  <Icon name="ChevronRight" size={16} className="ml-auto text-primary" />
                )}
              </Link>
            ))}
          </nav>

          {/* Auth Section */}
          <div className="p-6 border-t border-border">
            {!isAuthenticated ? (
              <div className="space-y-3">
                <Link to="/user-login" onClick={onClose} className="block">
                  <Button variant="outline" fullWidth iconName="LogIn" iconPosition="left">
                    Login
                  </Button>
                </Link>
                <Link to="/user-registration" onClick={onClose} className="block">
                  <Button variant="default" fullWidth iconName="UserPlus" iconPosition="left">
                    Sign Up
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {/* User Profile */}
                <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                    <Icon name="User" size={20} color="white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{userProfile?.full_name || 'User'}</p>
                    <p className="text-xs text-text-secondary capitalize">{userProfile?.role || 'user'} Account</p>
                  </div>
                </div>
                
                {/* Logout Button */}
                <Button 
                  variant="ghost" 
                  fullWidth 
                  iconName="LogOut" 
                  iconPosition="left"
                  onClick={() => { onClose(); onSignOut?.(); }}
                >
                  Logout
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper function to get appropriate icons for navigation items
const getIconForPath = (path) => {
  const iconMap = {
    '/landing-page': 'Home',
    '/questions-preparation-hub': 'HelpCircle',
    '/blog': 'BookOpen',
    '/contact': 'Mail',
    '/admin-dashboard': 'Settings',
    '/user-login': 'LogIn',
    '/user-registration': 'UserPlus',
  };
  
  return iconMap?.[path] || 'Circle';
};

export default MobileMenu;