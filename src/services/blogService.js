import { supabase } from '../lib/supabase';

export const blogService = {
  // Get all published blogs with optional filters
  async getPublishedBlogs(filters = {}) {
    let query = supabase?.from('blogs')?.select(`
        id,
        title,
        slug,
        content,
        excerpt,
        featured_image,
        tech_stack,
        is_featured,
        read_time,
        likes_count,
        views_count,
        published_at,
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
      `)?.eq('status', 'published')?.order('published_at', { ascending: false });

    if (filters?.techStack && filters?.techStack !== 'all') {
      query = query?.eq('tech_stack', filters?.techStack);
    }

    if (filters?.search) {
      query = query?.or(`title.ilike.%${filters?.search}%,content.ilike.%${filters?.search}%`);
    }

    if (filters?.featured) {
      query = query?.eq('is_featured', true);
    }

    if (filters?.limit) {
      query = query?.limit(filters?.limit);
    }

    const { data, error } = await query;
    if (error) {
      // Fallback without joins if relationship metadata not available
      const { data: fallback, error: fbErr } = await supabase
        .from('blogs')
        .select('id,title,slug,content,excerpt,featured_image,tech_stack,is_featured,read_time,likes_count,views_count,published_at,created_at,author_id')
        .eq('status','published')
        .order('published_at', { ascending: false });
      if (fbErr) throw fbErr;
      return fallback || [];
    }
    return data || [];
  },

  // Get single blog by slug
  async getBlogBySlug(slug) {
    const { data, error } = await supabase?.from('blogs')?.select(`
        id,
        title,
        slug,
        content,
        excerpt,
        featured_image,
        tech_stack,
        read_time,
        likes_count,
        views_count,
        published_at,
        created_at,
        categories (
          id,
          name,
          color_code
        ),
        user_profiles:author_id (
          id,
          full_name,
          bio
        )
      `)?.eq('slug', slug)?.eq('status', 'published')?.single();

    if (error) throw error;
    
    // Increment view count
    if (data) {
      await supabase?.from('blogs')?.update({ views_count: data?.views_count + 1 })?.eq('id', data?.id);
    }
    
    return data;
  },

  // Get blog comments
  async getBlogComments(blogId) {
    const { data, error } = await supabase?.from('blog_comments')?.select(`
        id,
        content,
        created_at,
        parent_comment_id,
        user_profiles:user_id (
          id,
          full_name
        )
      `)?.eq('blog_id', blogId)?.eq('is_approved', true)?.order('created_at', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  // Add comment to blog
  async addComment(blogId, content, parentCommentId = null) {
    const { data, error } = await supabase?.from('blog_comments')?.insert([{
        blog_id: blogId,
        content,
        parent_comment_id: parentCommentId
      }])?.select(`
        id,
        content,
        created_at,
        user_profiles:user_id (
          id,
          full_name
        )
      `)?.single();

    if (error) throw error;
    return data;
  },

  // Like/unlike blog
  async toggleBlogLike(blogId) {
    let existingLike = null;
    try {
      const { data } = await supabase?.from('blog_likes')?.select('*')?.eq('blog_id', blogId)?.single();
      existingLike = data;
    } catch (err) {
      // PGRST116 means no row found; treat as not liked
      if (!err?.code || err?.code !== 'PGRST116') throw err;
    }

    if (existingLike) {
      const { error } = await supabase?.from('blog_likes')?.delete()?.eq('id', existingLike?.id);
      if (error) throw error;
      return { action: 'unliked' };
    }

    const { data: userRes } = await supabase?.auth?.getUser();
    const userId = userRes?.user?.id;
    const { error } = await supabase?.from('blog_likes')?.insert([{ blog_id: blogId, user_id: userId }]);
    if (error) throw error;
    return { action: 'liked' };
  },

  // Check if user liked blog
  async checkUserLike(blogId) {
    const { data, error } = await supabase?.from('blog_likes')?.select('id')?.eq('blog_id', blogId)?.single();

    if (error && error?.code !== 'PGRST116') throw error;
    return !!data;
  },

  // Submit new blog for approval
  async submitBlog(blogData) {
    const { data: userRes } = await supabase.auth.getUser()
    const userId = userRes?.user?.id
    const payload = {
      ...blogData,
      status: 'pending',
      author_id: userId,
      slug: blogData?.title?.toLowerCase()?.replace(/[^a-z0-9]+/g, '-')?.replace(/(^-|-$)/g, '')
    }
    const { data, error } = await supabase?.from('blogs')?.insert([payload])?.select()?.single();
    
    if (error) throw error;
    return data;
  },

  // Get user's blogs
  async getUserBlogs() {
    const { data: userRes } = await supabase.auth.getUser()
    const userId = userRes?.user?.id
    const { data, error } = await supabase?.from('blogs')?.select(`
        id,
        title,
        slug,
        status,
        is_featured,
        likes_count,
        views_count,
        created_at,
        published_at,
        categories (
          id,
          name
        )
      `)?.eq('author_id', userId)?.order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async updateMyBlog(id, updates) {
    const { data, error } = await supabase
      ?.from('blogs')
      ?.update(updates)
      ?.eq('id', id)
      ?.select()
      ?.single();
    if (error) throw error;
    return data;
  },

  // Admin: Get pending blogs
  async getPendingBlogs() {
    const { data, error } = await supabase?.from('blogs')?.select(`
        id,
        title,
        excerpt,
        tech_stack,
        created_at,
        user_profiles:author_id (
          id,
          full_name,
          email
        )
      `)?.eq('status', 'pending')?.order('created_at', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  // Admin: Moderate blog
  async moderateBlog(blogId, action) {
    const status = action === 'approve' ? 'published' : 'rejected';
    const updates = {
      status,
      ...(action === 'approve' && { published_at: new Date()?.toISOString() })
    };

    const { error } = await supabase?.from('blogs')?.update(updates)?.eq('id', blogId);

    if (error) throw error;
  }
  ,
  // Bookmarks
  async toggleBookmark(blogId) {
    let existing = null
    try {
      const { data } = await supabase.from('blog_bookmarks').select('*').eq('blog_id', blogId).single()
      existing = data
    } catch (err) {
      if (!err?.code || err?.code !== 'PGRST116') throw err
    }
    if (existing) {
      const { error } = await supabase.from('blog_bookmarks').delete().eq('id', existing.id)
      if (error) throw error
      return { action: 'removed' }
    }
    const { data: userRes } = await supabase.auth.getUser()
    const userId = userRes?.user?.id
    const { error } = await supabase.from('blog_bookmarks').insert([{ blog_id: blogId, user_id: userId }])
    if (error) throw error
    return { action: 'added' }
  },
  async getMyBookmarkedBlogs() {
    const { data, error } = await supabase
      .from('blog_bookmarks')
      .select('blogs:blog_id ( id, title, slug, tech_stack, published_at )')
      .order('created_at', { ascending: false })
    if (error) throw error
    return (data || []).map(r => r.blogs)
  }
};