import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PendingApprovalCard = ({ type, item, onApprove, onReject, onRequestRevision, onView }) => {
  const getTypeIcon = (type) => {
    return type === 'question' ? 'HelpCircle' : 'BookOpen';
  };

  const getTypeColor = (type) => {
    return type === 'question' ? 'text-primary' : 'text-accent';
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const title = item?.title;
  const author = item?.user_profiles?.full_name || item?.author || 'Anonymous';
  const submittedAt = item?.created_at || item?.submittedAt;
  const preview = type === 'question' ? (item?.question_text || item?.preview || '') : (item?.excerpt || item?.preview || '');

  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:shadow-dark-sm transition-smooth">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className={`w-8 h-8 rounded-lg bg-muted flex items-center justify-center`}>
            <Icon name={getTypeIcon(type)} size={16} className={getTypeColor(type)} />
          </div>
          <div>
            <h4 className="font-medium text-foreground text-sm">{title}</h4>
            <p className="text-xs text-text-secondary">by {author} • {formatDate(submittedAt)}</p>
          </div>
        </div>
      </div>
      <p className="text-text-secondary text-sm mb-4 line-clamp-2">{preview}</p>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2" />
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="xs"
            iconName="Eye"
            onClick={() => onView?.(type, item)}
          >
            View
          </Button>
          <Button
            variant="ghost"
            size="xs"
            iconName="MessageSquare"
            onClick={() => onRequestRevision?.(item?.id)}
          >
            Revise
          </Button>
          <Button
            variant="ghost"
            size="xs"
            iconName="X"
            onClick={() => onReject(item?.id)}
          >
            Reject
          </Button>
          <Button
            variant="default"
            size="xs"
            iconName="Check"
            onClick={() => onApprove(item?.id)}
          >
            Approve
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PendingApprovalCard;