import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const BlogSidebar = ({ 
  categories, 
  popularTags, 
  recentPosts, 
  featuredAuthors,
  onCategoryFilter,
  onTagFilter,
  selectedCategory,
  isCollapsed,
  onToggleCollapse 
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e?.preventDefault();
    // Handle search functionality
    console.log('Searching for:', searchQuery);
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <div className="lg:hidden mb-6">
        <Button
          variant="outline"
          fullWidth
          iconName={isCollapsed ? "ChevronDown" : "ChevronUp"}
          iconPosition="right"
          onClick={onToggleCollapse}
        >
          {isCollapsed ? 'Show Filters' : 'Hide Filters'}
        </Button>
      </div>
      {/* Sidebar Content */}
      <aside className={`space-y-6 ${isCollapsed ? 'hidden lg:block' : 'block'}`}>
        {/* Search */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
            <Icon name="Search" size={20} className="text-primary" />
            <span>Search Articles</span>
          </h3>
          <form onSubmit={handleSearch}>
            <Input
              type="search"
              placeholder="Search by title, author, or topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              className="mb-3"
            />
            <Button variant="default" size="sm" fullWidth type="submit">
              Search
            </Button>
          </form>
        </div>

        {/* Categories */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
            <Icon name="Folder" size={20} className="text-primary" />
            <span>Categories</span>
          </h3>
          <div className="space-y-2">
            <button
              onClick={() => onCategoryFilter('all')}
              className={`w-full text-left px-3 py-2 rounded-lg transition-smooth focus-ring ${
                selectedCategory === 'all' ?'bg-primary text-primary-foreground' :'text-text-secondary hover:text-foreground hover:bg-muted'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">All Articles</span>
                <span className="text-sm opacity-75">
                  {categories?.reduce((sum, cat) => sum + cat?.count, 0)}
                </span>
              </div>
            </button>
            {categories?.map((category) => (
              <button
                key={category?.name}
                onClick={() => onCategoryFilter(category?.slug)}
                className={`w-full text-left px-3 py-2 rounded-lg transition-smooth focus-ring ${
                  selectedCategory === category?.slug
                    ? 'bg-primary text-primary-foreground'
                    : 'text-text-secondary hover:text-foreground hover:bg-muted'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{category?.name}</span>
                  <span className="text-sm opacity-75">{category?.count}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Popular Tags */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
            <Icon name="Tag" size={20} className="text-primary" />
            <span>Popular Tags</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {popularTags?.map((tag) => (
              <button
                key={tag?.name}
                onClick={() => onTagFilter(tag?.slug)}
                className="px-3 py-1 bg-muted text-text-secondary text-sm rounded-full hover:bg-primary/10 hover:text-primary transition-smooth border border-transparent hover:border-primary/20"
              >
                #{tag?.name} ({tag?.count})
              </button>
            ))}
          </div>
        </div>

        {/* Recent Posts */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
            <Icon name="Clock" size={20} className="text-primary" />
            <span>Recent Posts</span>
          </h3>
          <div className="space-y-4">
            {recentPosts?.map((post) => (
              <div key={post?.id} className="flex space-x-3 group cursor-pointer">
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <Image 
                    src={post?.image} 
                    alt={post?.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground text-sm line-clamp-2 group-hover:text-primary transition-smooth">
                    {post?.title}
                  </h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xs text-text-secondary">{post?.publishedAt}</span>
                    <span className="text-xs text-text-secondary">•</span>
                    <span className="text-xs text-text-secondary">{post?.readTime} min</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Authors */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
            <Icon name="Users" size={20} className="text-primary" />
            <span>Featured Authors</span>
          </h3>
          <div className="space-y-4">
            {featuredAuthors?.map((author) => (
              <div key={author?.id} className="flex items-center space-x-3 group cursor-pointer">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <Image 
                    src={author?.avatar} 
                    alt={author?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-foreground group-hover:text-primary transition-smooth">
                    {author?.name}
                  </h4>
                  <p className="text-sm text-text-secondary">{author?.title}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xs text-text-secondary">{author?.articles} articles</span>
                    <span className="text-xs text-text-secondary">•</span>
                    <div className="flex items-center space-x-1">
                      <Icon name="Users" size={12} />
                      <span className="text-xs text-text-secondary">{author?.followers}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-gradient-to-br from-primary/10 to-secondary/5 border border-primary/20 rounded-xl p-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Mail" size={24} color="white" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Stay Updated
            </h3>
            <p className="text-text-secondary text-sm mb-4">
              Get the latest data engineering insights delivered to your inbox weekly.
            </p>
            <Input
              type="email"
              placeholder="Enter your email"
              className="mb-3"
            />
            <Button variant="default" size="sm" fullWidth>
              Subscribe
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default BlogSidebar;