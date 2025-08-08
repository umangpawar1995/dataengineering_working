import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const AuthenticationPrompt = ({ 
  isOpen = false, 
  onClose, 
  title = "Unlock Full Access",
  message = "Sign up to access all interview questions and preparation materials.",
  showRegisterButton = true,
  showLoginButton = true,
  currentPath = ''
}) => {
  // Handle escape key and prevent body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      
      const handleEscape = (e) => {
        if (e?.key === 'Escape') {
          onClose?.();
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

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e?.target === e?.currentTarget) {
      onClose?.();
    }
  };

  const handleAuthAction = () => {
    // Store current path for redirect after authentication
    if (currentPath) {
      localStorage.setItem('redirectAfterAuth', currentPath);
    }
  };

  return (
    <div className="fixed inset-0 z-1200 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm transition-modal"
        onClick={handleBackdropClick}
        aria-hidden="true"
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-md bg-card border border-border rounded-xl shadow-dark-lg transition-modal transform">
        {/* Close Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 z-10"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <Icon name="X" size={20} />
        </Button>

        {/* Content */}
        <div className="p-8">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
              <Icon name="Lock" size={28} color="white" />
            </div>
          </div>

          {/* Title and Message */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-3">
              {title}
            </h2>
            <p className="text-text-secondary leading-relaxed">
              {message}
            </p>
          </div>

          {/* Features List */}
          <div className="mb-8 space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-5 h-5 bg-success/20 rounded-full flex items-center justify-center">
                <Icon name="Check" size={12} className="text-success" />
              </div>
              <span className="text-sm text-text-secondary">Access to 500+ interview questions</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-5 h-5 bg-success/20 rounded-full flex items-center justify-center">
                <Icon name="Check" size={12} className="text-success" />
              </div>
              <span className="text-sm text-text-secondary">Detailed solutions and explanations</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-5 h-5 bg-success/20 rounded-full flex items-center justify-center">
                <Icon name="Check" size={12} className="text-success" />
              </div>
              <span className="text-sm text-text-secondary">Progress tracking and bookmarks</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-5 h-5 bg-success/20 rounded-full flex items-center justify-center">
                <Icon name="Check" size={12} className="text-success" />
              </div>
              <span className="text-sm text-text-secondary">Community discussions and insights</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            {showRegisterButton && (
              <Link to="/user-registration" onClick={handleAuthAction} className="block">
                <Button 
                  variant="default" 
                  fullWidth 
                  iconName="UserPlus" 
                  iconPosition="left"
                  size="lg"
                >
                  Create Free Account
                </Button>
              </Link>
            )}
            
            {showLoginButton && (
              <Link to="/user-login" onClick={handleAuthAction} className="block">
                <Button 
                  variant="outline" 
                  fullWidth 
                  iconName="LogIn" 
                  iconPosition="left"
                  size="lg"
                >
                  Sign In
                </Button>
              </Link>
            )}
          </div>

          {/* Footer */}
          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-xs text-text-secondary text-center">
              Join thousands of data engineers preparing for their next role
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthenticationPrompt;