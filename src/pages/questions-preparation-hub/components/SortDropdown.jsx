import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SortDropdown = ({ currentSort, onSortChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const sortOptions = [
    { 
      value: 'relevance', 
      label: 'Most Relevant', 
      icon: 'Target',
      description: 'Best match for your search'
    },
    { 
      value: 'popularity', 
      label: 'Most Popular', 
      icon: 'TrendingUp',
      description: 'Highest voted questions'
    },
    { 
      value: 'newest', 
      label: 'Newest First', 
      icon: 'Clock',
      description: 'Recently added questions'
    },
    { 
      value: 'difficulty-asc', 
      label: 'Difficulty: Easy to Hard', 
      icon: 'ArrowUp',
      description: 'Start with easier questions'
    },
    { 
      value: 'difficulty-desc', 
      label: 'Difficulty: Hard to Easy', 
      icon: 'ArrowDown',
      description: 'Challenge yourself first'
    },
    { 
      value: 'company', 
      label: 'Company Name', 
      icon: 'Building',
      description: 'Alphabetical by company'
    }
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef?.current && !dropdownRef?.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSortSelect = (sortValue) => {
    onSortChange(sortValue);
    setIsOpen(false);
  };

  const currentSortOption = sortOptions?.find(option => option?.value === currentSort) || sortOptions?.[0];

  return (
    <div ref={dropdownRef} className="relative">
      {/* Trigger Button */}
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 min-w-[180px] justify-between"
      >
        <div className="flex items-center space-x-2">
          <Icon name={currentSortOption?.icon} size={16} />
          <span className="text-sm font-medium">{currentSortOption?.label}</span>
        </div>
        <Icon 
          name="ChevronDown" 
          size={16} 
          className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} 
        />
      </Button>
      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-80 bg-card border border-border rounded-lg shadow-dark-lg z-50">
          {/* Header */}
          <div className="px-4 py-3 border-b border-border">
            <div className="flex items-center space-x-2">
              <Icon name="ArrowUpDown" size={16} className="text-primary" />
              <span className="text-sm font-semibold text-foreground">Sort Questions</span>
            </div>
          </div>

          {/* Options */}
          <div className="py-2">
            {sortOptions?.map((option) => (
              <button
                key={option?.value}
                onClick={() => handleSortSelect(option?.value)}
                className={`w-full flex items-center justify-between px-4 py-3 hover:bg-muted transition-smooth focus-ring ${
                  currentSort === option?.value ? 'bg-primary/10 border-r-2 border-primary' : ''
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon 
                    name={option?.icon} 
                    size={18} 
                    className={currentSort === option?.value ? 'text-primary' : 'text-text-secondary'} 
                  />
                  <div className="text-left">
                    <div className={`text-sm font-medium ${
                      currentSort === option?.value ? 'text-primary' : 'text-foreground'
                    }`}>
                      {option?.label}
                    </div>
                    <div className="text-xs text-text-secondary">
                      {option?.description}
                    </div>
                  </div>
                </div>
                {currentSort === option?.value && (
                  <Icon name="Check" size={16} className="text-primary" />
                )}
              </button>
            ))}
          </div>

          {/* Footer */}
          <div className="px-4 py-2 border-t border-border">
            <p className="text-xs text-text-secondary">
              Sort preferences are saved for your session
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SortDropdown;