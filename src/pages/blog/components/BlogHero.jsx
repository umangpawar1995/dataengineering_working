import React from 'react';

import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const BlogHero = ({ featuredPost, isAuthenticated }) => {
  if (!featuredPost) return null;

  return (
    <section className="relative bg-gradient-to-br from-primary/20 via-secondary/10 to-background overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent z-10" />
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <span className="px-3 py-1 bg-primary/20 text-primary text-sm font-medium rounded-full border border-primary/30">
                Featured Article
              </span>
              <span className="text-text-secondary text-sm">
                {featuredPost?.readTime} min read
              </span>
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              {featuredPost?.title}
            </h1>
            
            <p className="text-lg text-text-secondary leading-relaxed">
              {featuredPost?.excerpt}
            </p>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full overflow-hidden">
                  <Image 
                    src={featuredPost?.author?.avatar} 
                    alt={featuredPost?.author?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-medium text-foreground">{featuredPost?.author?.name}</p>
                  <p className="text-sm text-text-secondary">{featuredPost?.publishedAt}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 text-text-secondary">
                <div className="flex items-center space-x-1">
                  <Icon name="Eye" size={16} />
                  <span className="text-sm">{featuredPost?.views}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="MessageCircle" size={16} />
                  <span className="text-sm">{featuredPost?.comments}</span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {featuredPost?.tags?.map((tag) => (
                <span 
                  key={tag}
                  className="px-3 py-1 bg-muted text-text-secondary text-sm rounded-full hover:bg-primary/10 hover:text-primary transition-smooth cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>
            
            <div className="flex items-center space-x-4 pt-4">
              <Button 
                variant="default" 
                size="lg"
                iconName="ArrowRight" 
                iconPosition="right"
              >
                Read Article
              </Button>
              
              {isAuthenticated && (
                <Button 
                  variant="outline" 
                  size="lg"
                  iconName="PenTool" 
                  iconPosition="left"
                >
                  Write Article
                </Button>
              )}
            </div>
          </div>
          
          {/* Featured Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-dark-lg">
              <Image 
                src={featuredPost?.image} 
                alt={featuredPost?.title}
                className="w-full h-full object-cover hover:scale-105 transition-smooth"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full opacity-20 blur-xl" />
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full opacity-30 blur-lg" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogHero;