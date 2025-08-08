import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BlogFilters = ({ 
  filters,
  onChange,
  viewMode = 'grid',
  onViewModeChange = () => {},
  totalPosts = 0,
  isAuthenticated,
  onWriteArticle 
}) => {
  const { sortBy = 'newest', techStack = 'all', search = '' } = filters || {}
  const sortOptions = [
    { value: 'newest', label: 'Newest First', icon: 'Calendar' },
    { value: 'popular', label: 'Most Popular', icon: 'TrendingUp' },
    { value: 'trending', label: 'Trending', icon: 'Flame' },
    { value: 'editors-choice', label: "Editor\'s Choice", icon: 'Star' }
  ];

  const viewModes = [
    { value: 'grid', icon: 'Grid3X3' },
    { value: 'list', icon: 'List' }
  ];

  return (
    <div className="bg-card border border-border rounded-xl p-6 mb-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        {/* Left Section - Results Count */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Icon name="BookOpen" size={20} className="text-primary" />
            <span className="text-foreground font-medium">
              {totalPosts?.toLocaleString()} Articles
            </span>
          </div>
          
          {/* View Mode Toggle */}
          <div className="hidden sm:flex items-center space-x-1 bg-muted rounded-lg p-1">
            {viewModes?.map((mode) => (
              <button
                key={mode?.value}
                onClick={() => onViewModeChange(mode?.value)}
                className={`p-2 rounded-md transition-smooth focus-ring ${
                  viewMode === mode?.value
                    ? 'bg-primary text-primary-foreground'
                    : 'text-text-secondary hover:text-foreground hover:bg-background'
                }`}
                aria-label={`Switch to ${mode?.value} view`}
              >
                <Icon name={mode?.icon} size={16} />
              </button>
            ))}
          </div>
        </div>

        {/* Right Section - Sort + Search + Tech + Write */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
          {/* Tech Stack filter */}
          <div className="flex items-center space-x-2">
            <span className="text-text-secondary text-sm font-medium">Tech:</span>
            <div className="flex flex-wrap gap-2">
              {['all','sql','python','snowflake','data_warehousing','spark','airflow'].map(t => (
                <button key={t} onClick={() => onChange({ techStack: t })} className={`px-3 py-1.5 rounded-lg text-sm font-medium ${techStack===t?'bg-primary text-primary-foreground':'bg-muted text-text-secondary hover:text-foreground hover:bg-background'}`}>{t.replace('_',' ')}</button>
              ))}
            </div>
          </div>

          {/* Search */}
          <div className="flex items-center space-x-2">
            <Icon name="Search" size={16} className="text-text-secondary" />
            <input value={search} onChange={(e)=>onChange({ search: e.target.value })} placeholder="Search blogs..." className="px-3 py-1.5 bg-muted text-foreground rounded-lg border border-border" />
          </div>

          {/* Sort Options */}
          <div className="flex items-center space-x-2">
            <Icon name="ArrowUpDown" size={16} className="text-text-secondary" />
            <span className="text-text-secondary text-sm font-medium">Sort by:</span>
            <div className="flex flex-wrap gap-2">
              {sortOptions?.map((option) => (
                <button
                  key={option?.value}
                  onClick={() => onChange({ sortBy: option?.value })}
                  className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-smooth focus-ring ${
                    sortBy === option?.value
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-text-secondary hover:text-foreground hover:bg-background'
                  }`}
                >
                  <Icon name={option?.icon} size={14} />
                  <span>{option?.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Write Article Button */}
          {isAuthenticated && (
            <Button
              variant="default"
              size="sm"
              iconName="PenTool"
              iconPosition="left"
              onClick={onWriteArticle}
              className="sm:ml-4"
            >
              Write Article
            </Button>
          )}
        </div>
      </div>
      {/* Mobile View Mode Toggle */}
      <div className="sm:hidden mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <span className="text-text-secondary text-sm font-medium">View:</span>
          <div className="flex items-center space-x-1 bg-muted rounded-lg p-1">
            {viewModes?.map((mode) => (
              <button
                key={mode?.value}
                onClick={() => onViewModeChange(mode?.value)}
                className={`p-2 rounded-md transition-smooth focus-ring ${
                  viewMode === mode?.value
                    ? 'bg-primary text-primary-foreground'
                    : 'text-text-secondary hover:text-foreground hover:bg-background'
                }`}
                aria-label={`Switch to ${mode?.value} view`}
              >
                <Icon name={mode?.icon} size={16} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogFilters;