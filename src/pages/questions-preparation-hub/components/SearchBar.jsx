import React, { useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const SearchBar = ({ 
  searchQuery, 
  onSearchChange, 
  onSearch, 
  isLoading = false,
  placeholder = "Search questions, topics, or companies..."
}) => {
  const searchRef = useRef(null);

  const handleInputChange = (e) => {
    const value = e?.target?.value;
    onSearchChange(value);
  };

  const handleKeyDown = (e) => {
    if (e?.key === 'Enter') {
      handleSearch();
    }
  };

  const handleSearch = () => {
    onSearch(searchQuery);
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
    </div>
  );
};

export default SearchBar;