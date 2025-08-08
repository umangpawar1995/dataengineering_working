import React, { useState } from 'react';

const SettingsPanel = () => {
  const [maintenance, setMaintenance] = useState(false)
  const [showFeatured, setShowFeatured] = useState(true)

  return (
    <div className="bg-gray-800/50 border border-gray-700/50 rounded-lg p-6">
      <h2 className="text-xl font-bold text-white mb-4">Site Settings</h2>
      <div className="space-y-4">
        <label className="flex items-center gap-3">
          <input type="checkbox" checked={maintenance} onChange={e => setMaintenance(e.target.checked)} />
          <span className="text-gray-200">Maintenance mode</span>
        </label>
        <label className="flex items-center gap-3">
          <input type="checkbox" checked={showFeatured} onChange={e => setShowFeatured(e.target.checked)} />
          <span className="text-gray-200">Show featured content on blog</span>
        </label>
        <p className="text-sm text-gray-400">Note: These are UI-only toggles for now; wire to DB/config if needed.</p>
      </div>
    </div>
  )
}

export default SettingsPanel


