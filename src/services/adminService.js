import { supabase } from '../lib/supabase';

export const adminService = {
  // Get dashboard analytics
  async getDashboardStats() {
    const [
      { data: users },
      { data: questions },
      { data: blogs },
      { data: contacts }
    ] = await Promise.all([
      supabase?.from('user_profiles')?.select('id, created_at, role'),
      supabase?.from('questions')?.select('id, status, created_at'),
      supabase?.from('blogs')?.select('id, status, created_at'),
      supabase?.from('contact_submissions')?.select('id, is_resolved, created_at')
    ]);

    return {
      totalUsers: users?.length || 0,
      newUsersThisMonth: users?.filter(u => 
        new Date(u.created_at)?.getMonth() === new Date()?.getMonth()
      )?.length || 0,
      totalQuestions: questions?.length || 0,
      pendingQuestions: questions?.filter(q => q?.status === 'pending')?.length || 0,
      approvedQuestions: questions?.filter(q => q?.status === 'approved')?.length || 0,
      totalBlogs: blogs?.length || 0,
      pendingBlogs: blogs?.filter(b => b?.status === 'pending')?.length || 0,
      publishedBlogs: blogs?.filter(b => b?.status === 'published')?.length || 0,
      totalContacts: contacts?.length || 0,
      unresolvedContacts: contacts?.filter(c => !c?.is_resolved)?.length || 0
    };
  },

  // Get all users for management
  async getAllUsers(filters = {}) {
    let query = supabase?.from('user_profiles')?.select(`
        id,
        email,
        full_name,
        role,
        is_active,
        years_experience,
        preferred_tech_stacks,
        created_at
      `)?.order('created_at', { ascending: false });

    if (filters?.role && filters?.role !== 'all') {
      query = query?.eq('role', filters?.role);
    }

    if (filters?.active !== undefined) {
      query = query?.eq('is_active', filters?.active);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  },

  // Update user role/status
  async updateUser(userId, updates) {
    const { error } = await supabase?.from('user_profiles')?.update(updates)?.eq('id', userId);

    if (error) throw error;
  },

  // Bulk upload questions from CSV data
  async bulkUploadQuestions(questions) {
    const { data, error } = await supabase?.from('questions')?.insert(questions?.map(q => ({
        ...q,
        status: 'pending' // All bulk uploads need approval
      })))?.select();

    if (error) throw error;
    return data;
  },

  // Get content moderation queue
  async getModerationQueue() {
    const [
      { data: pendingQuestions },
      { data: pendingBlogs },
      { data: pendingComments }
    ] = await Promise.all([
      supabase?.from('questions')?.select(`
          id,
          title,
          question_text,
          answer_text,
          difficulty,
          tech_stack,
          created_at,
          user_profiles:author_id (
            full_name,
            email
          )
        `)?.eq('status', 'pending')?.order('created_at'),
      supabase?.from('blogs')?.select(`
          id,
          title,
          excerpt,
          content,
          tech_stack,
          created_at,
          user_profiles:author_id (
            full_name,
            email
          )
        `)?.eq('status', 'pending')?.order('created_at'),
      supabase?.from('blog_comments')?.select(`
          id,
          content,
          created_at,
          user_profiles:user_id (
            full_name,
            email
          ),
          blogs (
            title
          )
        `)?.eq('is_approved', false)?.order('created_at')
    ]);

    return {
      questions: pendingQuestions || [],
      blogs: pendingBlogs || [],
      comments: pendingComments || []
    };
  },

  // Get platform activity over time
  async getActivityData() {
    const { data, error } = await supabase?.rpc('get_platform_activity');
    
    if (error) {
      // Fallback to basic query if RPC function doesn't exist
      const { data: fallbackData } = await supabase?.from('questions')?.select('created_at')?.gte('created_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)?.toISOString());
      
      return fallbackData || [];
    }
    
    return data || [];
  },

  // Schedule content visibility
  async scheduleContent(contentType, contentId, action, scheduledAt) {
    // This would typically be handled by a background job system
    // For now, we'll create a simple scheduled action record
    const { error } = await supabase?.from('scheduled_actions')?.insert([{
        content_type: contentType,
        content_id: contentId,
        action,
        scheduled_at: scheduledAt,
        status: 'pending'
      }]);

    if (error) throw error;
  },

  // Admin content management
  async getAllQuestions(filters = {}) {
    let query = supabase
      ?.from('questions')
      ?.select(`
        id, title, question_text, answer_text, status, difficulty, tech_stack, created_at,
        categories ( id, name ),
        user_profiles:author_id ( id, full_name, email )
      `)
      ?.order('created_at', { ascending: false });

    if (filters?.status && filters.status !== 'all') query = query?.eq('status', filters.status);
    if (filters?.techStack && filters.techStack !== 'all') query = query?.eq('tech_stack', filters.techStack);
    if (filters?.difficulty && filters.difficulty !== 'all') query = query?.eq('difficulty', filters.difficulty);
    if (filters?.search) query = query?.or(`title.ilike.%${filters.search}%,question_text.ilike.%${filters.search}%`);

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  },

  async getAllBlogs(filters = {}) {
    let query = supabase
      ?.from('blogs')
      ?.select(`
        id, title, slug, status, tech_stack, excerpt, published_at, created_at,
        categories ( id, name ),
        user_profiles:author_id ( id, full_name, email )
      `)
      ?.order('created_at', { ascending: false });

    if (filters?.status && filters.status !== 'all') query = query?.eq('status', filters.status);
    if (filters?.techStack && filters.techStack !== 'all') query = query?.eq('tech_stack', filters.techStack);
    if (filters?.search) query = query?.or(`title.ilike.%${filters.search}%,excerpt.ilike.%${filters.search}%`);

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  },

  async updateQuestion(id, updates) {
    const { data, error } = await supabase?.from('questions')?.update(updates)?.eq('id', id)?.select()?.single();
    if (error) throw error;
    return data;
  },

  async updateBlog(id, updates) {
    const { data, error } = await supabase?.from('blogs')?.update(updates)?.eq('id', id)?.select()?.single();
    if (error) throw error;
    return data;
  },

  async deleteQuestion(id) {
    const { error } = await supabase?.from('questions')?.delete()?.eq('id', id);
    if (error) throw error;
  },

  async deleteBlog(id) {
    const { error } = await supabase?.from('blogs')?.delete()?.eq('id', id);
    if (error) throw error;
  },

  async toggleQuestionVisibility(id, visible) {
    const status = visible ? 'approved' : 'rejected';
    return this.updateQuestion(id, { status });
  },

  async toggleBlogVisibility(id, visible) {
    const status = visible ? 'published' : 'archived';
    return this.updateBlog(id, { status });
  },

  // Create question (admin)
  async createQuestion(questionData, { approve = true } = {}) {
    const { data: userRes } = await supabase.auth.getUser();
    const authorId = userRes?.user?.id || null;

    const payload = {
      title: questionData.title,
      question_text: questionData.question_text,
      answer_text: questionData.answer_text,
      tech_stack: questionData.tech_stack,
      difficulty: questionData.difficulty,
      status: approve ? 'approved' : 'pending',
      author_id: authorId,
      category_id: questionData.category_id || null
    };

    const { data, error } = await supabase.from('questions').insert([payload]).select().single();
    if (error) throw error;
    return data;
  },

  // Analytics helpers
  async getCountsByTech() {
    const techs = ['sql','python','snowflake','data_warehousing','spark','airflow'];
    const [{ data: q }, { data: b }] = await Promise.all([
      supabase.from('questions').select('tech_stack'),
      supabase.from('blogs').select('tech_stack')
    ]);
    const qCounts = Object.fromEntries(techs.map(t => [t, 0]));
    const bCounts = Object.fromEntries(techs.map(t => [t, 0]));
    (q||[]).forEach(r => { if (r.tech_stack) qCounts[r.tech_stack] = (qCounts[r.tech_stack]||0)+1; });
    (b||[]).forEach(r => { if (r.tech_stack) bCounts[r.tech_stack] = (bCounts[r.tech_stack]||0)+1; });
    return { qCounts, bCounts };
  }
};