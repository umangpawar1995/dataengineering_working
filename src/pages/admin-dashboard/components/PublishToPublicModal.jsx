import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { adminService } from '../../../services/adminService'
import { userQuestionService } from '../../../services/userQuestionService'

const techOptions = ['sql','python','snowflake','data_warehousing','spark','airflow','tableau','powerbi']
const difficultyOptions = ['beginner','intermediate','advanced']

const PublishToPublicModal = ({ open, onClose, userQuestion, onPublished }) => {
  const [form, setForm] = useState({
    title: '',
    question_text: '',
    answer_text: '',
    tech_stack: 'sql',
    difficulty: 'beginner',
    tags: ''
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (userQuestion) {
      setForm({
        title: userQuestion.title || '',
        question_text: userQuestion.description || '',
        answer_text: userQuestion.admin_reply || '',
        tech_stack: (userQuestion.tech_stack && userQuestion.tech_stack[0]) || 'sql',
        difficulty: 'beginner',
        tags: ''
      })
    }
  }, [userQuestion])

  if (!open) return null

  const update = (k, v) => setForm(prev => ({ ...prev, [k]: v }))

  const publish = async () => {
    setError('')
    if (!form.title.trim() || !form.question_text.trim() || !form.answer_text.trim()) {
      setError('Please fill in title, question and answer')
      return
    }
    setSubmitting(true)
    try {
      await adminService.createQuestion({
        title: form.title.trim(),
        question_text: form.question_text.trim(),
        answer_text: form.answer_text.trim(),
        tech_stack: form.tech_stack,
        difficulty: form.difficulty
      }, { approve: true })
      await userQuestionService.adminMarkPublished(userQuestion.id)
      onPublished?.()
      onClose?.()
    } catch (e) {
      setError(e?.message || 'Failed to publish')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="relative w-full max-w-3xl mx-4 bg-gray-900 border border-gray-700 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white text-lg font-semibold">Publish to Public Q&A</h3>
          <button className="text-gray-400 hover:text-white" onClick={onClose}>✕</button>
        </div>
        {error && <div className="mb-4 p-3 bg-red-900/20 border border-red-500/30 text-red-200 rounded">{error}</div>}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm text-gray-300 mb-2">Title *</label>
            <input value={form.title} onChange={(e)=>update('title', e.target.value)} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm text-gray-300 mb-2">Question *</label>
            <textarea value={form.question_text} onChange={(e)=>update('question_text', e.target.value)} rows={6} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm text-gray-300 mb-2">Answer *</label>
            <textarea value={form.answer_text} onChange={(e)=>update('answer_text', e.target.value)} rows={8} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white" />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-2">Tech Stack</label>
            <select value={form.tech_stack} onChange={(e)=>update('tech_stack', e.target.value)} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white">
              {techOptions.map(t => <option key={t} value={t}>{t.replace('_',' ')}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-2">Difficulty</label>
            <select value={form.difficulty} onChange={(e)=>update('difficulty', e.target.value)} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white">
              {difficultyOptions.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm text-gray-300 mb-2">Tags (optional)</label>
            <input value={form.tags} onChange={(e)=>update('tags', e.target.value)} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white" placeholder="e.g., joins, window functions" />
          </div>
        </div>
        <div className="mt-6 flex items-center justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 rounded bg-gray-800 text-white border border-gray-700">Cancel</button>
          <button onClick={publish} disabled={submitting} className="px-4 py-2 rounded bg-purple-600 hover:bg-purple-700 text-white disabled:opacity-50">{submitting?'Publishing...':'Publish'}</button>
        </div>
      </motion.div>
    </div>
  )
}

export default PublishToPublicModal


