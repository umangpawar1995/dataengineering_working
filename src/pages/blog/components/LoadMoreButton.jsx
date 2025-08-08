import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LoadMoreButton = ({ 
  onLoadMore, 
  loading, 
  hasMore, 
  currentPage, 
  totalPages,
  totalPosts,
  loadedPosts 
}) => {
  if (!hasMore) {
    return (
      <div className="text-center py-8">
        <div className="inline-flex items-center space-x-2 text-text-secondary">
          <Icon name="CheckCircle" size={20} className="text-success" />
          <span className="font-medium">You've reached the end!</span>
        </div>
        <p className="text-sm text-text-secondary mt-2">
          You've viewed all {totalPosts?.toLocaleString()} articles
        </p>
      </div>
    );
  }

  return (
    <div className="text-center py-8">
      <div className="mb-4">
        <p className="text-text-secondary text-sm">
          Showing {loadedPosts?.toLocaleString()} of {totalPosts?.toLocaleString()} articles
        </p>
        <div className="w-full bg-muted rounded-full h-2 mt-2 max-w-xs mx-auto">
          <div 
            className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-300"
            style={{ width: `${(loadedPosts / totalPosts) * 100}%` }}
          />
        </div>
      </div>
      <Button
        variant="outline"
        size="lg"
        loading={loading}
        iconName="ChevronDown"
        iconPosition="right"
        onClick={onLoadMore}
        disabled={loading}
      >
        {loading ? 'Loading Articles...' : `Load More Articles (${totalPages - currentPage} pages left)`}
      </Button>
      <p className="text-xs text-text-secondary mt-3">
        Page {currentPage} of {totalPages}
      </p>
    </div>
  );
};

export default LoadMoreButton;