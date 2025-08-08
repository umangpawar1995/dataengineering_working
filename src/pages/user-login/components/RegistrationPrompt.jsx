import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RegistrationPrompt = () => {
  const benefits = [
    {
      icon: 'Database',
      title: 'Full Question Access',
      description: 'Access to 500+ interview questions across all tech stacks'
    },
    {
      icon: 'Users',
      title: 'Community Features',
      description: 'Join discussions, upvote questions, and share insights'
    },
    {
      icon: 'BookOpen',
      title: 'Learning Resources',
      description: 'Detailed solutions, explanations, and study materials'
    },
    {
      icon: 'TrendingUp',
      title: 'Progress Tracking',
      description: 'Track your preparation progress and bookmark favorites'
    }
  ];

  return (
    <div className="w-full max-w-md mx-auto mt-8">
      {/* Divider */}
      <div className="relative my-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-card text-text-secondary">New to the platform?</span>
        </div>
      </div>
      {/* Registration Card */}
      <div className="glass-card p-6 space-y-6">
        {/* Header */}
        <div className="text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Sparkles" size={24} color="white" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">
            Unlock Premium Features
          </h3>
          <p className="text-text-secondary text-sm">
            Join thousands of data engineers preparing for their next role
          </p>
        </div>

        {/* Benefits List */}
        <div className="space-y-4">
          {benefits?.map((benefit, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon name={benefit?.icon} size={16} className="text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-foreground mb-1">
                  {benefit?.title}
                </h4>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {benefit?.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <Link to="/user-registration" className="block">
          <Button
            variant="default"
            fullWidth
            iconName="UserPlus"
            iconPosition="left"
            size="lg"
            className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Create Free Account
          </Button>
        </Link>

        {/* Trust Indicators */}
        <div className="flex items-center justify-center space-x-6 pt-4 border-t border-border">
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={16} className="text-success" />
            <span className="text-xs text-text-secondary">Secure</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Zap" size={16} className="text-warning" />
            <span className="text-xs text-text-secondary">Instant Access</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Heart" size={16} className="text-destructive" />
            <span className="text-xs text-text-secondary">Free Forever</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationPrompt;