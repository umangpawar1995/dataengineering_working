import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { adminService } from '../../../services/adminService';

const techs = ['sql','python','snowflake','data_warehousing','spark','airflow'];
const diffs = ['beginner','intermediate','advanced'];

const AddQuestionModal = ({ open, onClose, onCreated }) => {
  const [form, setForm] = useState({ title: '', tech_stack: 'sql', difficulty: 'intermediate', question_text: '', answer_text: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const update = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      await adminService.createQuestion(form, { approve: true });
      onCreated?.();
      onClose?.();
    } catch (err) {
      setError(err?.message || 'Failed to create question');
    } finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 z-[9999]">
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-2xl bg-gray-900 border border-gray-700 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700">
            <h3 className="text-white font-semibold">Add Question</h3>
            <button className="text-gray-300 hover:text-white" onClick={onClose}>✕</button>
          </div>
          <form onSubmit={submit} className="p-6 space-y-4">
            {error && <div className="p-3 bg-red-900/20 border border-red-500/30 text-red-200 rounded">{error}</div>}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-300 mb-2">Title</label>
                <input className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white" name="title" value={form.title} onChange={update} required />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-2">Tech Stack</label>
                <select className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white" name="tech_stack" value={form.tech_stack} onChange={update}>
                  {techs.map(t => <option key={t} value={t}>{t.replace('_',' ')}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-2">Difficulty</label>
                <select className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white" name="difficulty" value={form.difficulty} onChange={update}>
                  {diffs.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-2">Question</label>
              <textarea rows={4} className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white" name="question_text" value={form.question_text} onChange={update} required />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-2">Answer</label>
              <textarea rows={6} className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white" name="answer_text" value={form.answer_text} onChange={update} required />
            </div>
            <div className="flex justify-end gap-3">
              <button type="button" className="px-4 py-2 bg-gray-700 text-white rounded" onClick={onClose}>Cancel</button>
              <button type="submit" disabled={loading} className="px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white rounded">{loading ? 'Creating...' : 'Create'}</button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default AddQuestionModal;


