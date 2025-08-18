import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { userQuestionService } from '../../../services/userQuestionService'

const techOptions = ['sql','python','snowflake','data_warehousing','spark','airflow','tableau','powerbi']

const AskQuestionModal = ({ open, onClose, onSubmitted }) => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tech, setTech] = useState([])
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  if (!open) return null

  const toggleTech = (t) => {
    setTech(prev => prev.includes(t) ? prev.filter(x => x!==t) : [...prev, t])
  }

  const submit = async () => {
    setError('')
    if (!title?.trim() || !description?.trim()) { setError('Please fill required fields'); return }
    setSubmitting(true)
    try {
      await userQuestionService.submit({ title: title.trim(), description: description.trim(), tech_stack: tech })
      onSubmitted?.()
      onClose?.()
    } catch (e) {
      setError(e?.message || 'Failed to submit')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="relative w-full max-w-2xl mx-4 bg-gray-900 border border-gray-700 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white text-lg font-semibold">Ask a Question</h3>
          <button className="text-gray-400 hover:text-white" onClick={onClose}>✕</button>
        </div>
        {error && <div className="mb-4 p-3 bg-red-900/20 border border-red-500/30 text-red-200 rounded">{error}</div>}
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-300 mb-2">Question Title *</label>
            <input value={title} onChange={(e)=>setTitle(e.target.value)} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white" placeholder="Short title" />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-2">Question Description *</label>
            <textarea value={description} onChange={(e)=>setDescription(e.target.value)} rows={6} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white" placeholder="Describe your question in detail" />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-2">Tech Stack (select one or more)</label>
            <div className="flex flex-wrap gap-2">
              {techOptions.map(t => (
                <button key={t} type="button" onClick={()=>toggleTech(t)} className={`px-3 py-1.5 rounded border ${tech.includes(t)?'bg-purple-600 text-white border-purple-500':'bg-gray-800 text-gray-300 border-gray-700'}`}>{t.replace('_',' ')}</button>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 rounded bg-gray-800 text-white border border-gray-700">Cancel</button>
          <button onClick={submit} disabled={submitting} className="px-4 py-2 rounded bg-purple-600 hover:bg-purple-700 text-white disabled:opacity-50">{submitting?'Submitting...':'Submit for Review'}</button>
        </div>
      </motion.div>
    </div>
  )
}

export default AskQuestionModal


