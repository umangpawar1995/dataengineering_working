import { supabase } from '../lib/supabase';

export const contactService = {
  // Create a new contact/feedback submission
  async submitContactForm(formData) {
    const submission = {
      name: formData?.name,
      email: formData?.email,
      subject: formData?.subject,
      message: formData?.message,
      submission_type: formData?.type === 'feedback' ? 'feedback' : 'contact',
    };

    try {
      const { data: userRes } = await supabase?.auth?.getUser();
      const userId = userRes?.user?.id;
      if (userId) submission.user_id = userId;
    } catch (_) {
      // ignore auth fetch issues; anonymous submissions allowed by policy
    }

    const { data, error } = await supabase
      ?.from('contact_submissions')
      ?.insert([submission])
      ?.select()
      ?.single();

    if (error) throw error;
    return data;
  },

  // Authenticated user: list own submissions
  async getMySubmissions() {
    const { data, error } = await supabase
      ?.from('contact_submissions')
      ?.select('*')
      ?.order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  // Admin: list all submissions with filters
  async getAllSubmissions(filters = {}) {
    let query = supabase?.from('contact_submissions')?.select('*').order('created_at', { ascending: false });
    if (filters?.type && filters?.type !== 'all') {
      query = query?.eq('submission_type', filters?.type);
    }
    if (typeof filters?.resolved === 'boolean') {
      query = query?.eq('is_resolved', filters?.resolved);
    }
    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  },

  // Admin: resolve a submission
  async resolveSubmission(id, adminNotes = '') {
    const { error } = await supabase
      ?.from('contact_submissions')
      ?.update({ is_resolved: true, admin_notes: adminNotes, resolved_at: new Date()?.toISOString() })
      ?.eq('id', id);
    if (error) throw error;
  }
};

export default contactService;
