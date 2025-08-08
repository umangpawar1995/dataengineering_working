import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { questionService } from '../../services/questionService';
import { blogService } from '../../services/blogService';

const UserContributionPortal = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('question');
  const [form, setForm] = useState({
    title: '',
    question_text: '',
    answer_text: '',
    difficulty: 'intermediate',
    tech_stack: 'sql',
    content: '',
    excerpt: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!loading && !user) navigate('/user-login', { state: { from: { pathname: '/contribute' } } });
  }, [user, loading, navigate]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submitQuestion = async () => {
    const payload = {
      title: form.title,
      question_text: form.question_text,
      answer_text: form.answer_text,
      difficulty: form.difficulty,
      tech_stack: form.tech_stack
    };
    await questionService.submitQuestion(payload);
  };

  const submitBlog = async () => {
    const payload = {
      title: form.title,
      content: form.content,
      excerpt: form.excerpt,
      tech_stack: form.tech_stack
    };
    await blogService.submitBlog(payload);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage('');
    setError('');
    try {
      if (tab === 'question') await submitQuestion();
      else await submitBlog();
      setMessage('Submitted for review. An admin will approve it soon.');
      setForm({ title: '', question_text: '', answer_text: '', difficulty: 'intermediate', tech_stack: 'sql', content: '', excerpt: '' });
    } catch (err) {
      setError('Submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-white">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-white mb-6">Contribute</h1>

        <div className="flex gap-4 mb-6">
          {['question', 'blog'].map(t => (
            <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 rounded ${tab === t ? 'bg-purple-600 text-white' : 'bg-gray-800 text-gray-300'}`}>
              {t === 'question' ? 'Question' : 'Blog'}
            </button>
          ))}
        </div>

        {message && <div className="mb-4 p-3 bg-green-900/20 border border-green-500/30 text-green-200 rounded">{message}</div>}
        {error && <div className="mb-4 p-3 bg-red-900/20 border border-red-500/30 text-red-200 rounded">{error}</div>}

        <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gray-800/50 border border-gray-700/50 rounded-lg p-6 space-y-4">
          <div>
            <label className="block text-sm text-gray-300 mb-2">Title</label>
            <input name="title" value={form.title} onChange={handleChange} required className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-2">Tech Stack</label>
              <select name="tech_stack" value={form.tech_stack} onChange={handleChange} className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white">
                <option value="sql">SQL</option>
                <option value="python">Python</option>
                <option value="snowflake">Snowflake</option>
                <option value="data_warehousing">Data Warehousing</option>
                <option value="spark">Spark</option>
                <option value="airflow">Airflow</option>
              </select>
            </div>

            {tab === 'question' && (
              <div>
                <label className="block text-sm text-gray-300 mb-2">Difficulty</label>
                <select name="difficulty" value={form.difficulty} onChange={handleChange} className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white">
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
            )}
          </div>

          {tab === 'question' ? (
            <>
              <div>
                <label className="block text-sm text-gray-300 mb-2">Question</label>
                <textarea name="question_text" value={form.question_text} onChange={handleChange} required rows={5} className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white" />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-2">Answer</label>
                <textarea name="answer_text" value={form.answer_text} onChange={handleChange} required rows={7} className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white" />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-sm text-gray-300 mb-2">Excerpt</label>
                <textarea name="excerpt" value={form.excerpt} onChange={handleChange} rows={3} className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white" />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-2">Content</label>
                <textarea name="content" value={form.content} onChange={handleChange} required rows={10} className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white" />
              </div>
            </>
          )}

          <button disabled={submitting} className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-6 py-3 rounded-lg">
            {submitting ? 'Submitting...' : 'Submit for Review'}
          </button>
        </motion.form>
      </div>
    </div>
  );
};

export default UserContributionPortal;


