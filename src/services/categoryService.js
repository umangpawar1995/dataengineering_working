import { supabase } from '../lib/supabase';

export const categoryService = {
  // Get all categories
  async getCategories() {
    const { data, error } = await supabase?.from('categories')?.select('*')?.eq('is_active', true)?.order('name');

    if (error) throw error;
    return data || [];
  },

  // Get categories by tech stack
  async getCategoriesByTechStack(techStack) {
    const { data, error } = await supabase?.from('categories')?.select('*')?.eq('tech_stack', techStack)?.eq('is_active', true)?.order('name');

    if (error) throw error;
    return data || [];
  },

  // Admin: Create new category
  async createCategory(categoryData) {
    const { data, error } = await supabase?.from('categories')?.insert([categoryData])?.select()?.single();

    if (error) throw error;
    return data;
  },

  // Admin: Update category
  async updateCategory(id, updates) {
    const { data, error } = await supabase?.from('categories')?.update(updates)?.eq('id', id)?.select()?.single();

    if (error) throw error;
    return data;
  },

  // Admin: Delete category
  async deleteCategory(id) {
    const { error } = await supabase?.from('categories')?.update({ is_active: false })?.eq('id', id);

    if (error) throw error;
  }
};