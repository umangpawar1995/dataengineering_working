import { supabase } from '../lib/supabase'

// NOTE: Requires a table `user_questions` in Supabase with columns:
// id (uuid, pk, default uuid_generate_v4()), user_id uuid, title text, description text,
// tech_stack text[], status text CHECK (status IN ('pending','answered','published')) default 'pending',
// admin_reply text, created_at timestamptz default now(), updated_at timestamptz default now()

export const userQuestionService = {
  async submit({ title, description, tech_stack }) {
    const { data: userRes } = await supabase.auth.getUser()
    const userId = userRes?.user?.id
    if (!userId) throw new Error('Not authenticated')
    const payload = { user_id: userId, title, description, tech_stack, status: 'pending' }
    const { data, error } = await supabase.from('user_questions').insert([payload]).select().single()
    if (error) throw error
    return data
  },

  async getMyQuestions() {
    const { data: userRes } = await supabase.auth.getUser()
    const userId = userRes?.user?.id
    if (!userId) return []
    const { data, error } = await supabase
      .from('user_questions')
      .select('id, title, description, tech_stack, status, admin_reply, created_at, updated_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    if (error) throw error
    return data || []
  },

  // Admin
  async adminList({ status = 'all', search = '' } = {}) {
    let query = supabase
      .from('user_questions')
      .select('id, user_id, title, description, tech_stack, status, admin_reply, created_at, updated_at')
      .order('created_at', { ascending: false })
    if (status && status !== 'all') query = query.eq('status', status)
    if (search) query = query.ilike('title', `%${search}%`)
    const { data, error } = await query
    if (error) throw error
    return data || []
  },

  async adminReply(id, reply, newStatus = 'answered') {
    const { data, error } = await supabase
      .from('user_questions')
      .update({ admin_reply: reply, status: newStatus, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    if (error) throw error
    return data
  },

  async adminEdit(id, updates) {
    const allowed = ['title', 'description', 'tech_stack']
    const safe = Object.fromEntries(Object.entries(updates || {}).filter(([k]) => allowed.includes(k)))
    const { data, error } = await supabase
      .from('user_questions')
      .update({ ...safe, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    if (error) throw error
    return data
  },

  async adminMarkPublished(id) {
    const { data, error } = await supabase
      .from('user_questions')
      .update({ status: 'published', updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    if (error) throw error
    return data
  }
  ,
  // Optional: create a public question upon publish
  async createPublicQuestionFromUserQuestion(userQuestion) {
    const payload = {
      title: userQuestion.title,
      question_text: userQuestion.description,
      answer_text: userQuestion.admin_reply || '',
      tech_stack: (userQuestion.tech_stack && userQuestion.tech_stack[0]) || 'sql',
      difficulty: 'beginner',
      status: 'approved'
    }
    const { data, error } = await supabase.from('questions').insert([payload]).select().single()
    if (error) throw error
    return data
  }
}


