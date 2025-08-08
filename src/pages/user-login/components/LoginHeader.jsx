import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <div className="text-center mb-8">
      {/* Logo */}
      <Link 
        to="/landing-page" 
        className="inline-flex items-center space-x-2 focus-ring rounded-md p-2 mb-6"
      >
        <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl shadow-lg">
          <Icon name="Database" size={24} color="white" />
        </div>
        <div className="flex flex-col text-left">
          <span className="text-2xl font-bold text-foreground leading-tight">
            DataEngineers
          </span>
          <span className="text-sm font-medium text-primary leading-tight">
            Hub
          </span>
        </div>
      </Link>

      {/* Welcome Text */}
      <div className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">
          Welcome Back
        </h1>
        <p className="text-text-secondary text-lg">
          Sign in to access your account and continue your data engineering journey
        </p>
      </div>

      {/* Quick Stats */}
      <div className="flex items-center justify-center space-x-8 mt-6 pt-6 border-t border-border">
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">500+</div>
          <div className="text-xs text-text-secondary">Questions</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">10K+</div>
          <div className="text-xs text-text-secondary">Engineers</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">95%</div>
          <div className="text-xs text-text-secondary">Success Rate</div>
        </div>
      </div>
    </div>
  );
};

export default LoginHeader;