import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ 
  isOpen, 
  onClose, 
  filters, 
  onFilterChange, 
  onClearFilters,
  isMobile = false 
}) => {
  const [expandedSections, setExpandedSections] = useState({
    techStack: true,
    difficulty: true,
    company: false,
    questionType: false
  });

  const techStackOptions = [
    { id: 'sql', label: 'SQL' },
    { id: 'snowflake', label: 'Snowflake' },
    { id: 'python', label: 'Python' },
    { id: 'data_warehousing', label: 'Data Warehousing' },
    { id: 'spark', label: 'Apache Spark' },
    { id: 'airflow', label: 'Apache Airflow' }
  ];

  const difficultyOptions = [
    { id: 'beginner', label: 'Beginner', color: 'text-success' },
    { id: 'intermediate', label: 'Intermediate', color: 'text-warning' },
    { id: 'advanced', label: 'Advanced', color: 'text-destructive' }
  ];

  const companyOptions = [];

  const questionTypeOptions = [];

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev?.[section]
    }));
  };

  // Single-select mode per requirement
  const handleFilterChange = (category, value, checked) => {
    const newValue = checked ? value : 'all';
    onFilterChange(category, [newValue]);
  };

  const getActiveFiltersCount = () => {
    return Object.values(filters)?.reduce((total, filterArray) => {
      return total + (Array.isArray(filterArray) ? filterArray?.length : 0);
    }, 0);
  };

  const FilterSection = ({ title, options, category, icon, colorKey = null }) => (
    <div className="border-b border-border last:border-b-0">
      <button
        onClick={() => toggleSection(category)}
        className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-smooth focus-ring"
      >
        <div className="flex items-center space-x-3">
          <Icon name={icon} size={18} className="text-text-secondary" />
          <span className="font-medium text-foreground">{title}</span>
          {filters?.[category]?.length > 0 && (
            <span className="px-2 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full">
              {filters?.[category]?.length}
            </span>
          )}
        </div>
        <Icon 
          name="ChevronDown" 
          size={16} 
          className={`text-text-secondary transition-transform ${
            expandedSections?.[category] ? 'rotate-180' : ''
          }`} 
        />
      </button>
      
      {expandedSections?.[category] && (
        <div className="px-4 pb-4 space-y-2">
          {options?.map((option) => (
            <div key={option?.id} className="flex items-center justify-between">
              <Checkbox
                label={option?.label}
                checked={(filters?.[category] || 'all') === option?.id}
                onChange={(e) => handleFilterChange(category, option?.id, e?.target?.checked)}
                className={colorKey ? option?.[colorKey] : ''}
              />
              {/* Hide counts per requirement */}
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Filter" size={20} className="text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Filters</h2>
        </div>
        {isMobile && (
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        )}
      </div>

      {/* Active Filters Summary */}
      {(['techStack','difficulty'].some(k => (filters?.[k] || 'all') !== 'all')) && (
        <div className="p-4 bg-primary/5 border-b border-border">
          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground">
              Filters active
            </span>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onClearFilters}
              iconName="X"
              iconPosition="left"
              iconSize={14}
            >
              Clear All
            </Button>
          </div>
        </div>
      )}

      {/* Filter Sections */}
      <div className="flex-1 overflow-y-auto">
        <FilterSection
          title="Technology Stack"
          options={techStackOptions}
          category="techStack"
          icon="Code"
        />
        <FilterSection
          title="Difficulty Level"
          options={difficultyOptions}
          category="difficulty"
          icon="BarChart3"
          colorKey="color"
        />
        <FilterSection
          title="Companies"
          options={companyOptions}
          category="company"
          icon="Building"
        />
        <FilterSection
          title="Question Type"
          options={questionTypeOptions}
          category="questionType"
          icon="HelpCircle"
        />
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="text-xs text-text-secondary text-center">
          Showing results from {techStackOptions?.reduce((sum, opt) => sum + opt?.count, 0)}+ questions
        </div>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <>
        {/* Mobile Backdrop */}
        {isOpen && (
          <div 
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-1100"
            onClick={onClose}
          />
        )}
        
        {/* Mobile Sidebar */}
        <div className={`fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-card border-r border-border z-1100 transform transition-modal ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
          {sidebarContent}
        </div>
      </>
    );
  }

  // Desktop Sidebar
  return (
    <div className={`w-80 bg-card border-r border-border transition-all duration-300 ${
      isOpen ? 'translate-x-0' : '-translate-x-full'
    }`}>
      {sidebarContent}
    </div>
  );
};

export default FilterSidebar;