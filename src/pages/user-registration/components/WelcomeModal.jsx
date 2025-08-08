import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WelcomeModal = ({ isOpen, onClose, userData }) => {
  const navigate = useNavigate();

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

  const handleGetStarted = () => {
    onClose();
    navigate('/questions-preparation-hub');
  };

  const handleExploreBlog = () => {
    onClose();
    navigate('/blog');
  };

  const onboardingTips = [
    {
      icon: 'Target',
      title: 'Practice Daily',
      description: 'Solve 3-5 questions daily to build consistency and improve your problem-solving skills.'
    },
    {
      icon: 'Users',
      title: 'Join Discussions',
      description: 'Engage with the community by commenting on blog posts and sharing your insights.'
    },
    {
      icon: 'BookOpen',
      title: 'Read Our Blog',
      description: 'Stay updated with the latest trends and best practices in data engineering.'
    },
    {
      icon: 'Trophy',
      title: 'Track Progress',
      description: 'Monitor your learning journey and celebrate your achievements along the way.'
    }
  ];

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e?.target === e?.currentTarget) {
      onClose();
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
      <div className="relative w-full max-w-2xl bg-card border border-border rounded-xl shadow-dark-lg transition-modal transform max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 z-10"
          onClick={onClose}
          aria-label="Close welcome modal"
        >
          <Icon name="X" size={20} />
        </Button>

        {/* Content */}
        <div className="p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                <Icon name="PartyPopper" size={32} color="white" />
              </div>
            </div>
            
            <h2 className="text-3xl font-bold text-foreground mb-3">
              Welcome to DataEngineers Hub!
            </h2>
            <p className="text-lg text-text-secondary mb-2">
              Hi {userData?.fullName?.split(' ')?.[0] || 'there'}! 🎉
            </p>
            <p className="text-text-secondary">
              Your account has been created successfully. You now have full access to our platform.
            </p>
          </div>

          {/* Account Summary */}
          <div className="bg-muted/50 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-semibold text-foreground mb-4">Your Account Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <Icon name="User" size={16} className="text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">{userData?.fullName}</p>
                  <p className="text-xs text-text-secondary">Full Name</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Icon name="Mail" size={16} className="text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">{userData?.email}</p>
                  <p className="text-xs text-text-secondary">Email Address</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Icon name="Briefcase" size={16} className="text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground capitalize">
                    {userData?.experienceLevel?.replace('-', ' ')} Level
                  </p>
                  <p className="text-xs text-text-secondary">Experience</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Icon name="Code" size={16} className="text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {userData?.specializations?.length || 0} Selected
                  </p>
                  <p className="text-xs text-text-secondary">Specializations</p>
                </div>
              </div>
            </div>
          </div>

          {/* Onboarding Tips */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-foreground mb-6">Get Started with These Tips</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {onboardingTips?.map((tip, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 bg-muted/30 rounded-lg">
                  <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name={tip?.icon} size={16} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{tip?.title}</h4>
                    <p className="text-xs text-text-secondary leading-relaxed">{tip?.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              variant="default"
              fullWidth
              iconName="Target"
              iconPosition="left"
              size="lg"
              onClick={handleGetStarted}
            >
              Start Practicing Questions
            </Button>
            <Button
              variant="outline"
              fullWidth
              iconName="BookOpen"
              iconPosition="left"
              size="lg"
              onClick={handleExploreBlog}
            >
              Explore Blog Posts
            </Button>
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-border text-center">
            <p className="text-sm text-text-secondary">
              Need help getting started? Check out our{' '}
              <button className="text-primary hover:underline">
                getting started guide
              </button>{' '}
              or{' '}
              <button className="text-primary hover:underline">
                contact support
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeModal;