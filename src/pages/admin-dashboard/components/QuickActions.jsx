import React from 'react';
import Icon from '../../../components/AppIcon';


const QuickActions = ({ onAction = () => {} }) => {
  const quickActions = [
    {
      id: 'add_question',
      label: 'Add Question',
      description: 'Create a new interview question',
      icon: 'Plus',
      color: 'primary',
      action: () => onAction('add_question')
    },
    {
      id: 'bulk_upload',
      label: 'Bulk Upload',
      description: 'Import questions from CSV/Excel',
      icon: 'Upload',
      color: 'success',
      action: () => onAction('bulk_upload')
    },
    {
      id: 'manage_users',
      label: 'Manage Users',
      description: 'View and manage user accounts',
      icon: 'Users',
      color: 'accent',
      action: () => onAction('manage_users')
    },
    {
      id: 'content_review',
      label: 'Review Content',
      description: 'Approve pending submissions',
      icon: 'Eye',
      color: 'warning',
      action: () => onAction('content_review')
    },
    {
      id: 'analytics',
      label: 'View Analytics',
      description: 'Check platform performance',
      icon: 'BarChart3',
      color: 'secondary',
      action: () => onAction('analytics')
    },
    {
      id: 'settings',
      label: 'Site Settings',
      description: 'Configure platform settings',
      icon: 'Settings',
      color: 'muted',
      action: () => onAction('settings')
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      primary: 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/20',
      success: 'bg-success/10 text-success border-success/20 hover:bg-success/20',
      accent: 'bg-accent/10 text-accent border-accent/20 hover:bg-accent/20',
      warning: 'bg-warning/10 text-warning border-warning/20 hover:bg-warning/20',
      secondary: 'bg-secondary/10 text-secondary border-secondary/20 hover:bg-secondary/20',
      muted: 'bg-muted text-text-secondary border-border hover:bg-muted/80'
    };
    return colors?.[color] || colors?.primary;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Quick Actions</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {quickActions?.map((action) => (
          <button
            key={action?.id}
            onClick={action?.action}
            className={`p-4 rounded-lg border transition-smooth text-left focus-ring ${getColorClasses(action?.color)}`}
          >
            <div className="flex items-center space-x-3 mb-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getColorClasses(action?.color)}`}>
                <Icon name={action?.icon} size={20} />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-foreground">{action?.label}</h4>
              </div>
              <Icon name="ChevronRight" size={16} className="text-text-secondary" />
            </div>
            <p className="text-sm text-text-secondary">{action?.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;