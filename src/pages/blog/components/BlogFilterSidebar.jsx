import React, { useState } from 'react'
import Icon from '../../../components/AppIcon'
import Button from '../../../components/ui/Button'

const techStackOptions = [
  { id: 'sql', label: 'SQL' },
  { id: 'snowflake', label: 'Snowflake' },
  { id: 'python', label: 'Python' },
  { id: 'data_warehousing', label: 'Data Warehousing' },
  { id: 'spark', label: 'Apache Spark' },
  { id: 'airflow', label: 'Apache Airflow' }
]

const BlogFilterSidebar = ({ filters, onFilterChange, onClearFilters, onContribute }) => {
  const [expanded, setExpanded] = useState(true)

  const handleTechSelect = (value) => {
    onFilterChange({ techStack: value })
  }

  const hasActive = (filters?.techStack || 'all') !== 'all'

  return (
    <div className="w-80 bg-card border-r border-border">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Filter" size={20} className="text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Filters</h2>
        </div>
      </div>

      {/* Active indicator + clear */}
      {hasActive && (
        <div className="p-4 bg-primary/5 border-b border-border">
          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground">Filters active</span>
            <Button variant="ghost" size="sm" onClick={onClearFilters} iconName="X" iconPosition="left" iconSize={14}>Clear All</Button>
          </div>
        </div>
      )}

      {/* Tech Stack */}
      <div className="border-b border-border">
        <button onClick={() => setExpanded(v => !v)} className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-smooth focus-ring">
          <div className="flex items-center space-x-3">
            <Icon name="Code" size={18} className="text-text-secondary" />
            <span className="font-medium text-foreground">Technology Stack</span>
          </div>
          <Icon name="ChevronDown" size={16} className={`text-text-secondary transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>
        {expanded && (
          <div className="px-4 pb-4 space-y-2">
            {['all', ...techStackOptions.map(o => o.id)].map((t) => (
              <button key={t} onClick={() => handleTechSelect(t)} className={`w-full text-left px-3 py-2 rounded ${ (filters?.techStack||'all')===t ? 'bg-primary text-primary-foreground' : 'bg-muted text-text-secondary hover:text-foreground hover:bg-background' }`}>{t.replace('_',' ')}</button>
            ))}
          </div>
        )}
      </div>

      {/* Contribute tile */}
      <div className="p-4">
        <div className="bg-gradient-to-r from-purple-900/30 to-indigo-900/30 rounded-lg p-4 border border-purple-500/20">
          <h3 className="text-foreground font-semibold mb-2">Contribute to Community</h3>
          <p className="text-text-secondary text-sm mb-3">Share your knowledge by writing a blog post.</p>
          <Button onClick={onContribute} className="w-full">Write Blog Post</Button>
        </div>
      </div>
    </div>
  )
}

export default BlogFilterSidebar


