import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationPanel = ({ notifications, onMarkAsRead, onMarkAllAsRead }) => {
  const [filter, setFilter] = useState('all');

  const filteredNotifications = notifications?.filter(notification => {
    if (filter === 'unread') return !notification?.read;
    if (filter === 'urgent') return notification?.priority === 'high';
    return true;
  });

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'question_submitted':
        return 'HelpCircle';
      case 'blog_submitted':
        return 'BookOpen';
      case 'user_registered':
        return 'UserPlus';
      case 'report_submitted':
        return 'AlertTriangle';
      case 'system_alert':
        return 'Bell';
      default:
        return 'Info';
    }
  };

  const getNotificationColor = (type, priority) => {
    if (priority === 'high') return 'text-error';
    switch (type) {
      case 'question_submitted':
        return 'text-primary';
      case 'blog_submitted':
        return 'text-accent';
      case 'user_registered':
        return 'text-success';
      case 'report_submitted':
        return 'text-warning';
      default:
        return 'text-text-secondary';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now - time) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Notifications</h3>
          <Button
            variant="ghost"
            size="sm"
            iconName="CheckCheck"
            onClick={onMarkAllAsRead}
          >
            Mark All Read
          </Button>
        </div>
        
        {/* Filter Tabs */}
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {[
            { key: 'all', label: 'All', count: notifications?.length },
            { key: 'unread', label: 'Unread', count: notifications?.filter(n => !n?.read)?.length },
            { key: 'urgent', label: 'Urgent', count: notifications?.filter(n => n?.priority === 'high')?.length }
          ]?.map((tab) => (
            <button
              key={tab?.key}
              onClick={() => setFilter(tab?.key)}
              className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-smooth ${
                filter === tab?.key
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-text-secondary hover:text-foreground'
              }`}
            >
              {tab?.label}
              {tab?.count > 0 && (
                <span className={`ml-2 px-2 py-0.5 text-xs rounded-full ${
                  filter === tab?.key
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-border text-text-secondary'
                }`}>
                  {tab?.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
      {/* Notifications List */}
      <div className="max-h-96 overflow-y-auto">
        {filteredNotifications?.length > 0 ? (
          <div className="divide-y divide-border">
            {filteredNotifications?.map((notification) => (
              <div
                key={notification?.id}
                className={`p-4 hover:bg-muted/50 transition-smooth ${
                  !notification?.read ? 'bg-primary/5 border-l-4 border-l-primary' : ''
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0`}>
                    <Icon 
                      name={getNotificationIcon(notification?.type)} 
                      size={16} 
                      className={getNotificationColor(notification?.type, notification?.priority)}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className={`text-sm ${!notification?.read ? 'font-medium text-foreground' : 'text-text-secondary'}`}>
                          {notification?.message}
                        </p>
                        <p className="text-xs text-text-secondary mt-1">
                          {formatTimeAgo(notification?.timestamp)}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2 ml-3">
                        {notification?.priority === 'high' && (
                          <div className="w-2 h-2 bg-error rounded-full" />
                        )}
                        {!notification?.read && (
                          <Button
                            variant="ghost"
                            size="xs"
                            iconName="Check"
                            onClick={() => onMarkAsRead(notification?.id)}
                          />
                        )}
                      </div>
                    </div>
                    {notification?.actionUrl && (
                      <Button
                        variant="ghost"
                        size="xs"
                        className="mt-2"
                        iconName="ExternalLink"
                        iconPosition="right"
                      >
                        View Details
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center">
            <Icon name="Bell" size={48} className="text-text-secondary mx-auto mb-4" />
            <p className="text-text-secondary">
              {filter === 'all' ? 'No notifications' : `No ${filter} notifications`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationPanel;