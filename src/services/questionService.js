import { supabase } from '../lib/supabase';

export const questionService = {
  // Get all approved questions with optional filters
  async getApprovedQuestions(filters = {}) {
    let query = supabase?.from('questions')?.select(`
        id,
        title,
        question_text,
        answer_text,
        difficulty,
        tech_stack,
        upvotes,
        downvotes,
        created_at,
        categories (
          id,
          name,
          color_code
        ),
        user_profiles:author_id (
          id,
          full_name
        )
      `)?.eq('status', 'approved')?.order('created_at', { ascending: false });

    if (filters?.techStack && filters?.techStack !== 'all') {
      query = query?.eq('tech_stack', filters?.techStack);
    }

    if (filters?.difficulty && filters?.difficulty !== 'all') {
      query = query?.eq('difficulty', filters?.difficulty);
    }

    if (filters?.search) {
      query = query?.or(`title.ilike.%${filters?.search}%,question_text.ilike.%${filters?.search}%`);
    }

    if (filters?.limit) {
      query = query?.limit(filters?.limit);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  },

  // Get approved questions with exact count and pagination (range)
  async getApprovedQuestionsWithCount(filters = {}) {
    const page = Number(filters?.page) || 1;
    const pageSize = Number(filters?.pageSize) || 20;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let query = supabase?.from('questions')?.select(`
        id,
        title,
        question_text,
        answer_text,
        difficulty,
        tech_stack,
        upvotes,
        downvotes,
        created_at,
        categories (
          id,
          name,
          color_code
        ),
        user_profiles:author_id (
          id,
          full_name
        )
      `, { count: 'exact' })?.eq('status', 'approved')?.order('created_at', { ascending: false })?.range(from, to);

    if (filters?.techStack && filters?.techStack !== 'all') {
      query = query?.eq('tech_stack', filters?.techStack);
    }

    if (filters?.difficulty && filters?.difficulty !== 'all') {
      query = query?.eq('difficulty', filters?.difficulty);
    }

    if (filters?.search) {
      query = query?.or(`title.ilike.%${filters?.search}%,question_text.ilike.%${filters?.search}%`);
    }

    const { data, error, count } = await query;
    if (error) throw error;
    return { data: data || [], count: count || 0 };
  },

  // Get user's contributed questions
  async getUserQuestions() {
    const { data: userRes } = await supabase.auth.getUser()
    const userId = userRes?.user?.id
    const { data, error } = await supabase?.from('questions')?.select(`
        id,
        title,
        question_text,
        answer_text,
        difficulty,
        tech_stack,
        status,
        upvotes,
        downvotes,
        created_at,
        categories (
          id,
          name,
          color_code
        )
      `)?.eq('author_id', userId)?.order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  // Submit new question for approval
  async submitQuestion(questionData) {
    let authorId = null;
    try {
      const { data: userRes } = await supabase?.auth?.getUser();
      authorId = userRes?.user?.id || null;
    } catch (_) {}

    const { data, error } = await supabase?.from('questions')?.insert([{
        ...questionData,
        status: 'pending',
        author_id: authorId
      }])?.select()?.single();
    
    if (error) throw error;
    return data;
  },

  // Vote on a question
  async voteQuestion(questionId, voteType) {
    const { data: userRes } = await supabase.auth.getUser()
    const userId = userRes?.user?.id
    if (!userId) throw new Error('Please sign in to vote')

    let existingVote = null;
    try {
      const { data } = await supabase
        ?.from('question_votes')
        ?.select('*')
        ?.eq('question_id', questionId)
        ?.eq('user_id', userId)
        ?.single();
      existingVote = data;
    } catch (err) {
      if (!err?.code || err?.code !== 'PGRST116') throw err;
    }

    if (existingVote) {
      if (existingVote?.vote_type === voteType) {
        const { error } = await supabase?.from('question_votes')?.delete()?.eq('id', existingVote?.id);
        if (error) throw error;
        return { action: 'removed' };
      }
      const { error } = await supabase?.from('question_votes')?.update({ vote_type: voteType })?.eq('id', existingVote?.id);
      if (error) throw error;
      return { action: 'updated' };
    }

    const { error } = await supabase?.from('question_votes')?.insert([{ question_id: questionId, vote_type: voteType, user_id: userId }]);
    if (error) throw error;
    return { action: 'created' };
  },

  // Get user's vote for a question
  async getUserVote(questionId) {
    try {
      const { data } = await supabase
        ?.from('question_votes')
        ?.select('vote_type')
        ?.eq('question_id', questionId)
        ?.single();
      return data?.vote_type || null;
    } catch (err) {
      if (err?.code === 'PGRST116') return null;
      throw err;
    }
  },

  // Admin: Get pending questions
  async getPendingQuestions() {
    const { data, error } = await supabase?.from('questions')?.select(`
        id,
        title,
        question_text,
        answer_text,
        difficulty,
        tech_stack,
        created_at,
        categories (
          id,
          name
        ),
        user_profiles:author_id (
          id,
          full_name,
          email
        )
      `)?.eq('status', 'pending')?.order('created_at', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  // Admin: Approve/reject question
  async moderateQuestion(questionId, action, adminNotes = '') {
    const status = action === 'approve' ? 'approved' : 'rejected';
    const { error } = await supabase?.from('questions')?.update({
        status,
        approved_at: action === 'approve' ? new Date()?.toISOString() : null
      })?.eq('id', questionId);

    if (error) throw error;
  },

  // Get single question by ID
  async getQuestion(id) {
    const { data, error } = await supabase?.from('questions')?.select(`
        id,
        title,
        question_text,
        answer_text,
        difficulty,
        tech_stack,
        upvotes,
        downvotes,
        created_at,
        categories (
          id,
          name,
          color_code
        ),
        user_profiles:author_id (
          id,
          full_name
        )
      `)?.eq('id', id)?.single();

    if (error) throw error;
    return data;
  }
  ,
  // Bookmarks
  async toggleBookmark(questionId) {
    let existing = null
    try {
      const { data } = await supabase.from('question_bookmarks').select('*').eq('question_id', questionId).single()
      existing = data
    } catch (err) {
      if (!err?.code || err?.code !== 'PGRST116') throw err
    }
    if (existing) {
      const { error } = await supabase.from('question_bookmarks').delete().eq('id', existing.id)
      if (error) throw error
      return { action: 'removed' }
    }
    const { data: userRes } = await supabase.auth.getUser()
    const userId = userRes?.user?.id
    const { error } = await supabase.from('question_bookmarks').insert([{ question_id: questionId, user_id: userId }])
    if (error) throw error
    return { action: 'added' }
  },
  async getMyBookmarkedQuestions() {
    const { data: userRes } = await supabase.auth.getUser()
    const userId = userRes?.user?.id
    const { data: bms, error: bmErr } = await supabase
      .from('question_bookmarks')
      .select('question_id')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    if (bmErr) throw bmErr
    const ids = (bms || []).map(b => b.question_id)
    if (!ids.length) return []
    const { data, error } = await supabase
      .from('questions')
      .select('id, title, tech_stack, created_at')
      .in('id', ids)
      .order('created_at', { ascending: false })
    if (error) throw error
    return data || []
  },

  async updateMyQuestion(id, updates) {
    const { data, error } = await supabase
      .from('questions')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    if (error) throw error
    return data
  }
};