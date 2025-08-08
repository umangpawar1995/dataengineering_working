import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { blogService } from '../../../services/blogService'

const BlogPreviewModal = ({ open, blog, onClose, onSaved }) => {
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    title: blog?.title || '',
    excerpt: blog?.excerpt || '',
    content: blog?.content || ''
  })
  const [saving, setSaving] = useState(false)
  if (!open || !blog) return null
  const update = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  const save = async () => {
    setSaving(true)
    try {
      await blogService.updateMyBlog(blog.id, form)
      setEditing(false)
      onSaved?.()
    } finally { setSaving(false) }
  }
  return (
    <div className="fixed inset-0 z-[9999]">
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="w-full max-w-3xl bg-gray-900 border border-gray-700 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700">
            <h3 className="text-white font-semibold">Blog</h3>
            <div className="flex gap-2">
              {!editing && <button className="px-3 py-1 bg-gray-700 text-white rounded" onClick={() => setEditing(true)}>Edit</button>}
              <button className="text-gray-300 hover:text-white" onClick={onClose}>✕</button>
            </div>
          </div>
          <div className="p-6 space-y-4">
            {!editing ? (
              <>
                <h4 className="text-white text-xl font-semibold">{blog.title}</h4>
                <div className="text-sm text-gray-400">{blog.tech_stack?.replace('_',' ')}</div>
                <div>
                  <h5 className="text-gray-200 font-medium mb-2">Excerpt</h5>
                  <p className="text-gray-300 whitespace-pre-line">{blog.excerpt}</p>
                </div>
                <div>
                  <h5 className="text-gray-200 font-medium mb-2">Content</h5>
                  <p className="text-gray-300 whitespace-pre-line">{blog.content}</p>
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Title</label>
                  <input name="title" value={form.title} onChange={update} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white" />
                </div>
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Excerpt</label>
                  <textarea rows={3} name="excerpt" value={form.excerpt} onChange={update} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white" />
                </div>
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Content</label>
                  <textarea rows={8} name="content" value={form.content} onChange={update} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white" />
                </div>
                <div className="flex justify-end gap-2">
                  <button className="px-4 py-2 bg-gray-700 text-white rounded" onClick={() => setEditing(false)}>Cancel</button>
                  <button disabled={saving} className="px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white rounded" onClick={save}>{saving ? 'Saving...' : 'Save'}</button>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default BlogPreviewModal


