import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const SearchBar = ({ 
  searchQuery, 
  onSearchChange, 
  onSearch, 
  suggestions = [],
  isLoading = false,
  placeholder = "Search questions, topics, or companies..."
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(-1);
  const searchRef = useRef(null);
  const suggestionsRef = useRef(null);

  // Mock suggestions based on search query
  const mockSuggestions = [
    { type: 'question', text: 'SQL window functions', count: 23 },
    { type: 'topic', text: 'Data modeling best practices', count: 15 },
    { type: 'company', text: 'Google data engineer interview', count: 8 },
    { type: 'question', text: 'Snowflake performance optimization', count: 12 },
    { type: 'topic', text: 'Apache Spark streaming', count: 19 },
    { type: 'company', text: 'Amazon data pipeline questions', count: 14 }
  ];

  const filteredSuggestions = searchQuery?.length > 2 
    ? mockSuggestions?.filter(suggestion => 
        suggestion?.text?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      )?.slice(0, 6)
    : [];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef?.current && !searchRef?.current?.contains(event.target)) {
        setShowSuggestions(false);
        setSelectedSuggestionIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const value = e?.target?.value;
    onSearchChange(value);
    setShowSuggestions(value?.length > 0);
    setSelectedSuggestionIndex(-1);
  };

  const handleKeyDown = (e) => {
    if (!showSuggestions || filteredSuggestions?.length === 0) {
      if (e?.key === 'Enter') {
        handleSearch();
      }
      return;
    }

    switch (e?.key) {
      case 'ArrowDown':
        e?.preventDefault();
        setSelectedSuggestionIndex(prev => 
          prev < filteredSuggestions?.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e?.preventDefault();
        setSelectedSuggestionIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e?.preventDefault();
        if (selectedSuggestionIndex >= 0) {
          handleSuggestionClick(filteredSuggestions?.[selectedSuggestionIndex]);
        } else {
          handleSearch();
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        setSelectedSuggestionIndex(-1);
        break;
    }
  };

  const handleSearch = () => {
    onSearch(searchQuery);
    setShowSuggestions(false);
    setSelectedSuggestionIndex(-1);
  };

  const handleSuggestionClick = (suggestion) => {
    onSearchChange(suggestion?.text);
    onSearch(suggestion?.text);
    setShowSuggestions(false);
    setSelectedSuggestionIndex(-1);
  };

  const getSuggestionIcon = (type) => {
    switch (type) {
      case 'question': return 'HelpCircle';
      case 'topic': return 'Hash';
      case 'company': return 'Building';
      default: return 'Search';
    }
  };

  const getSuggestionTypeLabel = (type) => {
    switch (type) {
      case 'question': return 'Question';
      case 'topic': return 'Topic';
      case 'company': return 'Company';
      default: return 'Search';
    }
  };

  return (
    <div ref={searchRef} className="relative w-full max-w-2xl">
      {/* Search Input */}
      <div className="relative">
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
          <Icon 
            name={isLoading ? "Loader2" : "Search"} 
            size={20} 
            className={`text-text-secondary ${isLoading ? 'animate-spin' : ''}`} 
          />
        </div>
        <Input
          type="text"
          value={searchQuery}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="pl-12 pr-12 h-12 text-base"
        />
        {searchQuery && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              onSearchChange('');
              setShowSuggestions(false);
            }}
            className="absolute right-12 top-1/2 transform -translate-y-1/2 h-8 w-8"
          >
            <Icon name="X" size={16} />
          </Button>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={handleSearch}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8"
        >
          <Icon name="Search" size={16} />
        </Button>
      </div>
      {/* Suggestions Dropdown */}
      {showSuggestions && filteredSuggestions?.length > 0 && (
        <div 
          ref={suggestionsRef}
          className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-dark-lg z-50 max-h-80 overflow-y-auto"
        >
          {/* Header */}
          <div className="px-4 py-2 border-b border-border">
            <span className="text-xs font-medium text-text-secondary uppercase tracking-wide">
              Suggestions
            </span>
          </div>

          {/* Suggestions List */}
          <div className="py-2">
            {filteredSuggestions?.map((suggestion, index) => (
              <button
                key={`${suggestion?.type}-${suggestion?.text}`}
                onClick={() => handleSuggestionClick(suggestion)}
                className={`w-full flex items-center justify-between px-4 py-3 hover:bg-muted transition-smooth focus-ring ${
                  index === selectedSuggestionIndex ? 'bg-muted' : ''
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon 
                    name={getSuggestionIcon(suggestion?.type)} 
                    size={16} 
                    className="text-text-secondary" 
                  />
                  <div className="text-left">
                    <div className="text-sm font-medium text-foreground">
                      {suggestion?.text}
                    </div>
                    <div className="text-xs text-text-secondary">
                      {getSuggestionTypeLabel(suggestion?.type)}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-text-secondary">
                    {suggestion?.count} results
                  </span>
                  <Icon name="ArrowUpRight" size={14} className="text-text-secondary" />
                </div>
              </button>
            ))}
          </div>

          {/* Footer */}
          <div className="px-4 py-2 border-t border-border">
            <div className="flex items-center justify-between text-xs text-text-secondary">
              <span>Press Enter to search</span>
              <div className="flex items-center space-x-2">
                <kbd className="px-2 py-1 bg-muted rounded text-xs">↑↓</kbd>
                <span>to navigate</span>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* No Results */}
      {showSuggestions && searchQuery?.length > 2 && filteredSuggestions?.length === 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-dark-lg z-50">
          <div className="px-4 py-8 text-center">
            <Icon name="Search" size={24} className="text-text-secondary mx-auto mb-2" />
            <p className="text-sm text-text-secondary">No suggestions found</p>
            <p className="text-xs text-text-secondary mt-1">
              Try searching for SQL, Python, or company names
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;