import React from 'react';
import Icon from '../../../components/AppIcon';

const SystemHealthPanel = ({ healthData }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy':
        return 'text-success';
      case 'warning':
        return 'text-warning';
      case 'critical':
        return 'text-error';
      default:
        return 'text-text-secondary';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'healthy':
        return 'CheckCircle';
      case 'warning':
        return 'AlertTriangle';
      case 'critical':
        return 'XCircle';
      default:
        return 'Circle';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'healthy':
        return 'bg-success/10 border-success/20';
      case 'warning':
        return 'bg-warning/10 border-warning/20';
      case 'critical':
        return 'bg-error/10 border-error/20';
      default:
        return 'bg-muted border-border';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">System Health</h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
          <span className="text-sm text-success">Live</span>
        </div>
      </div>
      <div className="space-y-4">
        {healthData?.map((item) => (
          <div key={item?.id} className={`p-4 rounded-lg border ${getStatusBg(item?.status)}`}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-3">
                <Icon 
                  name={getStatusIcon(item?.status)} 
                  size={20} 
                  className={getStatusColor(item?.status)} 
                />
                <span className="font-medium text-foreground">{item?.name}</span>
              </div>
              <span className={`text-sm font-medium ${getStatusColor(item?.status)}`}>
                {item?.status?.charAt(0)?.toUpperCase() + item?.status?.slice(1)}
              </span>
            </div>
            
            {item?.metrics && (
              <div className="grid grid-cols-2 gap-4 mt-3">
                {item?.metrics?.map((metric, index) => (
                  <div key={index} className="text-sm">
                    <span className="text-text-secondary">{metric?.label}:</span>
                    <span className="ml-2 font-medium text-foreground">{metric?.value}</span>
                  </div>
                ))}
              </div>
            )}
            
            {item?.description && (
              <p className="text-sm text-text-secondary mt-2">{item?.description}</p>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">Last updated:</span>
          <span className="text-foreground font-medium">
            {new Date()?.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              second: '2-digit'
            })}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SystemHealthPanel;