import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, User, Clock } from 'lucide-react';
import { questionService } from '../../services/questionService';
import { supabase } from '../../lib/supabase';
import MainHeader from '../../components/ui/MainHeader';

const QuestionDetail = () => {
  const { id } = useParams();
  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await questionService.getQuestion(id);
        setQuestion(data);
        // Track view (public insert allowed by policy)
        try {
          await supabase?.from('question_views')?.insert([{ question_id: id }]);
        } catch (_) {}
      } catch (err) {
        setError('Question not found.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-white">Loading question...</p>
        </div>
      </div>
    );
  }

  if (error || !question) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl text-white mb-4">{error || 'Question not found'}</h1>
          <Link to="/questions-preparation-hub" className="text-purple-400 hover:text-purple-300">Back to Questions</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <MainHeader />
      <div className="container mx-auto px-4 py-8">
        <Link to="/questions-preparation-hub" className="inline-flex items-center text-purple-400 hover:text-purple-300 mb-6">
          <ArrowLeft size={18} className="mr-2" /> Back to Questions
        </Link>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-lg p-6"
        >
          <h1 className="text-3xl font-bold text-white mb-3">{question.title}</h1>
          <div className="flex items-center gap-4 text-sm text-gray-400 mb-6">
            <div className="flex items-center gap-1">
              <User size={14} />
              <span>{question?.user_profiles?.full_name || 'Anonymous'}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock size={14} />
              <span>{new Date(question.created_at).toLocaleString()}</span>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold text-white mb-2">Question</h2>
            <p className="text-gray-200 whitespace-pre-wrap">{question.question_text}</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">Answer</h2>
            <p className="text-gray-200 whitespace-pre-wrap">{question.answer_text}</p>
          </div>
        </motion.article>
      </div>
    </div>
  );
};

export default QuestionDetail;


