import React from 'react';

const ContentFilters = ({ filters, onChange, showDifficulty = false }) => {
  return (
    <div className="flex flex-wrap gap-3">
      <input className="px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white" placeholder="Search..." value={filters.search} onChange={(e) => onChange({ search: e.target.value })} />
      <select className="px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white" value={filters.techStack} onChange={(e) => onChange({ techStack: e.target.value })}>
        <option value="all">All Tech</option>
        {['sql','python','snowflake','data_warehousing','spark','airflow'].map(t => <option key={t} value={t}>{t.replace('_',' ')}</option>)}
      </select>
      {showDifficulty && (
        <select className="px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white" value={filters.difficulty || 'all'} onChange={(e) => onChange({ difficulty: e.target.value })}>
          <option value="all">All Difficulty</option>
          {['beginner','intermediate','advanced'].map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      )}
      <select className="px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white" value={filters.status} onChange={(e) => onChange({ status: e.target.value })}>
        <option value="all">All Status</option>
        <option value="pending">Pending</option>
        <option value="approved">Approved/Published</option>
        <option value="rejected">Rejected/Archived</option>
      </select>
    </div>
  )
}

export default ContentFilters


