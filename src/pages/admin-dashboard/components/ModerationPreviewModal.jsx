import React from 'react'
import { motion } from 'framer-motion'

const ModerationPreviewModal = ({ open, type, item, onClose }) => {
  if (!open || !item) return null
  const author = item?.user_profiles?.full_name || 'Anonymous'
  const when = new Date(item?.created_at).toLocaleString()
  return (
    <div className="fixed inset-0 z-[9999]">
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="w-full max-w-3xl bg-gray-900 border border-gray-700 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700">
            <h3 className="text-white font-semibold">{type === 'question' ? 'Question Preview' : 'Blog Preview'}</h3>
            <button className="text-gray-300 hover:text-white" onClick={onClose}>✕</button>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <h4 className="text-xl text-white font-semibold">{item?.title}</h4>
              <p className="text-sm text-gray-400">by {author} • {when}</p>
            </div>
            {type === 'question' ? (
              <>
                <div className="text-sm text-gray-300"><span className="text-gray-400">Tech:</span> {item?.tech_stack?.replace('_',' ')}</div>
                <div className="text-sm text-gray-300"><span className="text-gray-400">Difficulty:</span> {item?.difficulty}</div>
                <div>
                  <h5 className="text-gray-200 font-medium mb-2">Question</h5>
                  <p className="text-gray-300 whitespace-pre-line">{item?.question_text}</p>
                </div>
                <div>
                  <h5 className="text-gray-200 font-medium mb-2">Answer</h5>
                  <p className="text-gray-300 whitespace-pre-line">{item?.answer_text}</p>
                </div>
              </>
            ) : (
              <>
                <div className="text-sm text-gray-300"><span className="text-gray-400">Tech:</span> {item?.tech_stack?.replace('_',' ')}</div>
                <div>
                  <h5 className="text-gray-200 font-medium mb-2">Excerpt</h5>
                  <p className="text-gray-300 whitespace-pre-line">{item?.excerpt}</p>
                </div>
                <div>
                  <h5 className="text-gray-200 font-medium mb-2">Content</h5>
                  <p className="text-gray-300 whitespace-pre-line">{item?.content}</p>
                </div>
              </>
            )}
            <div className="flex justify-end">
              <button className="px-4 py-2 bg-gray-700 text-white rounded" onClick={onClose}>Close</button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default ModerationPreviewModal


