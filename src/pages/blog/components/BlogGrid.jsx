import React from 'react';
import BlogCard from './BlogCard';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BlogGrid = ({ blogs, posts, viewMode = 'grid', onReadMore, loading, user }) => {
  const items = blogs || posts || []
  if (loading) {
    return (
      <div className={`grid gap-6 ${
        viewMode === 'grid' ?'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' :'grid-cols-1'
      }`}>
        {Array.from({ length: 6 })?.map((_, index) => (
          <div key={index} className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="aspect-[16/9] bg-muted shimmer" />
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-20 h-6 bg-muted rounded-full shimmer" />
                <div className="w-16 h-4 bg-muted rounded shimmer" />
              </div>
              <div className="space-y-2">
                <div className="w-full h-6 bg-muted rounded shimmer" />
                <div className="w-3/4 h-6 bg-muted rounded shimmer" />
              </div>
              <div className="space-y-2">
                <div className="w-full h-4 bg-muted rounded shimmer" />
                <div className="w-full h-4 bg-muted rounded shimmer" />
                <div className="w-2/3 h-4 bg-muted rounded shimmer" />
              </div>
              <div className="flex items-center justify-between pt-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-muted rounded-full shimmer" />
                  <div className="space-y-1">
                    <div className="w-20 h-4 bg-muted rounded shimmer" />
                    <div className="w-16 h-3 bg-muted rounded shimmer" />
                  </div>
                </div>
                <div className="flex space-x-4">
                  <div className="w-8 h-4 bg-muted rounded shimmer" />
                  <div className="w-8 h-4 bg-muted rounded shimmer" />
                  <div className="w-8 h-4 bg-muted rounded shimmer" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!items || items?.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon name="BookOpen" size={32} className="text-text-secondary" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">No Articles Found</h3>
        <p className="text-text-secondary mb-6">
          We couldn't find any articles matching your criteria. Try adjusting your filters or search terms.
        </p>
        <Button variant="outline" iconName="RefreshCw" iconPosition="left">
          Reset Filters
        </Button>
      </div>
    );
  }

  return (
    <div className={`grid gap-6 ${
      viewMode === 'grid' ?'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' :'grid-cols-1'
    }`}>
      {items?.map((blog) => (
        <BlogCard key={blog?.id} blog={blog} user={user} />
      ))}
    </div>
  );
};

export default BlogGrid;