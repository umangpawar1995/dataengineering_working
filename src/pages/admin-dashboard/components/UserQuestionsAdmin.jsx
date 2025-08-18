import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { userQuestionService } from '../../../services/userQuestionService'
import PublishToPublicModal from './PublishToPublicModal'

const UserQuestionsAdmin = () => {
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('all')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [edit, setEdit] = useState(null)
  const [publishItem, setPublishItem] = useState(null)

  const load = async () => {
    try {
      setLoading(true)
      const data = await userQuestionService.adminList({ status, search })
      setItems(data)
    } catch (e) {
      setError('Failed to load')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [status, search])

  const saveReply = async (id, reply) => { await userQuestionService.adminReply(id, reply); load() }
  const saveEdit = async () => {
    if (!edit) return
    const { id, title, description, tech_stack } = edit
    await userQuestionService.adminEdit(id, { title, description, tech_stack })
    setEdit(null)
    load()
  }
  const publish = async (id) => { await userQuestionService.adminMarkPublished(id); load() }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <select value={status} onChange={(e)=>setStatus(e.target.value)} className="bg-gray-800 text-white border border-gray-700 rounded px-3 py-2">
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="answered">Answered</option>
            <option value="published">Published</option>
          </select>
          <input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search title..." className="bg-gray-800 text-white border border-gray-700 rounded px-3 py-2" />
        </div>
      </div>

      {loading ? (
        <div className="text-gray-400">Loading...</div>
      ) : error ? (
        <div className="text-red-400">{error}</div>
      ) : (
        <div className="space-y-3">
          {items.map(it => (
            <div key={it.id} className="bg-gray-800/50 border border-gray-700/50 rounded p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-semibold">{it.title}</div>
                  <div className="text-gray-300 text-sm mb-1">{it.description?.slice(0,160)}</div>
                  <div className="text-xs text-gray-400">{it.status === 'answered' && '✅ Already Answered'}{it.status === 'published' && '✅ Published'}{(it.status === 'pending') && 'Pending'}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={()=>setEdit({ ...it })} className="px-3 py-1.5 rounded bg-gray-700 text-white">Edit</button>
                  <button onClick={async()=>{ const reply = prompt('Reply to user (private)', it.admin_reply||''); if (reply!=null) await saveReply(it.id, reply) }} className="px-3 py-1.5 rounded bg-gray-700 text-white">{it.admin_reply ? 'Update Reply' : 'Reply Privately'}</button>
                  {it.status !== 'published' && (
                    <button onClick={()=>setPublishItem(it)} className="px-3 py-1.5 rounded bg-purple-600 text-white">Publish to Public</button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {edit && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/70" onClick={()=>setEdit(null)} />
          <div className="relative w-full max-w-2xl mx-4 bg-gray-900 border border-gray-700 rounded-xl p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="text-white font-semibold">Edit Question</div>
              <button className="text-gray-400" onClick={()=>setEdit(null)}>✕</button>
            </div>
            <div className="space-y-3">
              <input value={edit.title} onChange={(e)=>setEdit(prev=>({ ...prev, title:e.target.value }))} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white" />
              <textarea value={edit.description} onChange={(e)=>setEdit(prev=>({ ...prev, description:e.target.value }))} rows={6} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white" />
              <input value={(edit.tech_stack||[]).join(', ')} onChange={(e)=>setEdit(prev=>({ ...prev, tech_stack: e.target.value.split(',').map(s=>s.trim()).filter(Boolean) }))} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white" placeholder="sql, python" />
            </div>
            <div className="mt-4 flex items-center justify-end gap-2">
              <button onClick={()=>setEdit(null)} className="px-4 py-2 rounded bg-gray-800 text-white border border-gray-700">Cancel</button>
              {edit?._publishPublic ? (
                <button onClick={async()=>{ await saveEdit(); await userQuestionService.createPublicQuestionFromUserQuestion(edit); await userQuestionService.adminMarkPublished(edit.id); setEdit(null); load(); }} className="px-4 py-2 rounded bg-purple-600 hover:bg-purple-700 text-white">Confirm & Publish to Public</button>
              ) : (
                <button onClick={saveEdit} className="px-4 py-2 rounded bg-purple-600 hover:bg-purple-700 text-white">Save</button>
              )}
            </div>
          </div>
        </div>
      )}

      {publishItem && (
        <PublishToPublicModal open={!!publishItem} userQuestion={publishItem} onClose={()=>setPublishItem(null)} onPublished={()=>{ setPublishItem(null); load(); }} />
      )}
    </div>
  )
}

export default UserQuestionsAdmin


