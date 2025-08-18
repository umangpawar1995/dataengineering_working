import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import MainHeader from '../../components/ui/MainHeader';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';

const techOptions = [
  { value: 'sql', label: 'SQL' },
  { value: 'python', label: 'Python' },
  { value: 'snowflake', label: 'Snowflake' },
  { value: 'data_warehousing', label: 'Data Warehousing' },
  { value: 'spark', label: 'Spark' },
  { value: 'airflow', label: 'Airflow' },
  { value: 'tableau', label: 'Tableau' },
  { value: 'powerbi', label: 'Power BI' },
  { value: 'aws', label: 'AWS' },
  { value: 'azure', label: 'Azure' },
  { value: 'gcp', label: 'GCP' }
]

const ProfilePage = () => {
  const { user, userProfile } = useAuth()
  const [form, setForm] = useState({ full_name: '', bio: '', years_experience: 0, preferred_tech_stacks: [] })
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [passwords, setPasswords] = useState({ current: '', new: '' })
  const [changingPwd, setChangingPwd] = useState(false)

  useEffect(() => {
    if (userProfile) {
      setForm({
        full_name: userProfile.full_name || '',
        bio: userProfile.bio || '',
        years_experience: userProfile.years_experience || 0,
        preferred_tech_stacks: userProfile.preferred_tech_stacks || []
      })
    }
  }, [userProfile])

  const updateField = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const saveProfile = async () => {
    if (!user) return
    setSaving(true)
    setMessage('')
    setError('')
    try {
      const { error } = await supabase.from('user_profiles').update({
        full_name: form.full_name,
        bio: form.bio,
        years_experience: Number(form.years_experience) || 0,
        preferred_tech_stacks: form.preferred_tech_stacks
      }).eq('id', user.id)
      if (error) throw error
      setMessage('Profile updated')
    } catch (e) {
      setError(e.message || 'Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  const changePassword = async () => {
    setChangingPwd(true)
    setError('')
    setMessage('')
    try {
      const { error } = await supabase.auth.updateUser({ password: passwords.new })
      if (error) throw error
      setMessage('Password updated')
      setPasswords({ current: '', new: '' })
    } catch (e) {
      setError(e.message || 'Failed to change password')
    } finally {
      setChangingPwd(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <MainHeader />
      <div className="container mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gray-800/50 border border-gray-700/50 rounded-lg p-6">
          <h1 className="text-2xl text-white font-semibold mb-4">My Profile</h1>

          {message && <div className="mb-4 p-3 bg-green-900/20 border border-green-500/30 text-green-200 rounded">{message}</div>}
          {error && <div className="mb-4 p-3 bg-red-900/20 border border-red-500/30 text-red-200 rounded">{error}</div>}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Input label="Full name" name="full_name" value={form.full_name} onChange={updateField} />
            </div>
            <div>
              <Input label="Years of experience" name="years_experience" type="number" value={form.years_experience} onChange={updateField} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-2">Bio</label>
              <textarea className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white" rows={4} name="bio" value={form.bio} onChange={updateField} />
            </div>
            <div className="md:col-span-2">
              <Select label="Preferred tech stacks" multiple clearable options={techOptions} value={form.preferred_tech_stacks} onChange={(v) => setForm(prev => ({ ...prev, preferred_tech_stacks: v }))} />
            </div>
          </div>

          <div className="mt-4 flex gap-3">
            <Button onClick={saveProfile} loading={saving}>Save Profile</Button>
          </div>

          <hr className="my-6 border-gray-700/50" />

          <h2 className="text-xl text-white font-semibold mb-4">Change Password</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="New Password" type="password" value={passwords.new} onChange={(e) => setPasswords(prev => ({ ...prev, new: e.target.value }))} />
          </div>
          <div className="mt-4">
            <Button onClick={changePassword} loading={changingPwd}>Update Password</Button>
          </div>

          <hr className="my-6 border-gray-700/50" />

          <UserContent />
        </motion.div>
      </div>
    </div>
  )
}

const UserContent = () => {
  const [tab, setTab] = useState('questions')
  const [questions, setQuestions] = useState([])
  const [blogs, setBlogs] = useState([])
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState([])
  const [bookmarkedBlogs, setBookmarkedBlogs] = useState([])
  const [myAsked, setMyAsked] = useState([])
  const [preview, setPreview] = useState({ open: false, item: null })
  const [blogPreview, setBlogPreview] = useState({ open: false, item: null })

  useEffect(() => {
    const load = async () => {
      const { questionService } = await import('../../services/questionService')
      const { blogService } = await import('../../services/blogService')
      const { userQuestionService } = await import('../../services/userQuestionService')
      try {
        const [myQ, myB, bmQ, bmB, asked] = await Promise.all([
          questionService.getUserQuestions(),
          blogService.getUserBlogs(),
          questionService.getMyBookmarkedQuestions(),
          blogService.getMyBookmarkedBlogs(),
          userQuestionService.getMyQuestions()
        ])
        setQuestions(myQ)
        setBlogs(myB)
        setBookmarkedQuestions(bmQ)
        setBookmarkedBlogs(bmB)
        setMyAsked(asked)
      } catch (_) {}
    }
    load()
  }, [])

  const TabButton = ({ id, children }) => (
    <button onClick={() => setTab(id)} className={`px-3 py-2 rounded ${tab === id ? 'bg-purple-600 text-white' : 'bg-gray-700 text-gray-300'}`}>{children}</button>
  )

  return (
    <div>
      <div className="flex gap-2 mb-4">
        <TabButton id="questions">My Questions</TabButton>
        <TabButton id="blogs">My Blogs</TabButton>
        <TabButton id="bmq">Bookmarked Questions</TabButton>
        <TabButton id="bmb">Bookmarked Blogs</TabButton>
        <TabButton id="asked">Asked (to Admin)</TabButton>
      </div>

      {tab === 'questions' && <SimpleList items={questions} type="question" onOpen={(it)=>setPreview({ open:true, item: it })} />}
      {tab === 'blogs' && <SimpleList items={blogs} type="blog" onOpen={(it)=>setBlogPreview({ open:true, item: it })} />}
      {tab === 'bmq' && <SimpleList items={bookmarkedQuestions} type="question" onOpen={(it)=>setPreview({ open:true, item: it })} />}
      {tab === 'bmb' && <SimpleList items={bookmarkedBlogs} type="blog" />}
      {tab === 'asked' && (
        <div className="space-y-2">
          {myAsked?.length ? myAsked.map((it) => (
            <div key={it.id} className="bg-gray-800/40 border border-gray-700/40 rounded p-3">
              <div className="text-gray-200 font-medium">{it.title}</div>
              <div className="text-gray-400 text-sm">Status: {it.status}</div>
              {it.admin_reply && (
                <div className="mt-2 text-gray-300 text-sm">Admin Reply: {it.admin_reply}</div>
              )}
            </div>
          )) : <p className="text-gray-400">No items</p>}
        </div>
      )}

      {preview.open && (
        <QuestionPreviewModal open={preview.open} question={preview.item} onClose={()=>setPreview({ open:false, item:null })} onSaved={() => {
          setPreview({ open:false, item:null })
        }} />
      )}
      {blogPreview.open && (
        <BlogPreviewModal open={blogPreview.open} blog={blogPreview.item} onClose={()=>setBlogPreview({ open:false, item:null })} onSaved={() => {
          setBlogPreview({ open:false, item:null })
        }} />
      )}
    </div>
  )
}

import QuestionPreviewModal from './components/QuestionPreviewModal'
import BlogPreviewModal from './components/BlogPreviewModal'

const SimpleList = ({ items, type, onOpen }) => (
  <div className="space-y-2">
    {items?.length ? items.map((it) => (
      <div key={it.id} className="bg-gray-800/40 border border-gray-700/40 rounded p-3 flex justify-between">
        <div className="text-gray-200">{it.title}</div>
        <button className="text-purple-400" onClick={()=>onOpen?.(it)}>Open</button>
      </div>
    )) : <p className="text-gray-400">No items</p>}
  </div>
)

export default ProfilePage


