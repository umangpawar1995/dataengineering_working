import React from 'react';
import { motion } from 'framer-motion';

const faqs = [
  {
    q: 'What is DataEngineers Hub?',
    a: 'A community-driven platform for data engineering interview preparation with curated questions and blogs.'
  },
  {
    q: 'How do I contribute questions or blogs?',
    a: 'Create an account, then use the Submit Question or Write a Blog Post modal. Submissions are reviewed by admins.'
  },
  {
    q: 'Why can I only see limited content while logged out?',
    a: 'Guests can preview limited content. Sign in to view all questions, bookmark, and vote.'
  },
  {
    q: 'How does voting work?',
    a: 'Signed-in users can upvote or downvote questions. Scores are shown to everyone.'
  },
  {
    q: 'What are the difficulty levels?',
    a: 'Beginner (easy), Intermediate (medium), and Advanced (hard). Sorting supports these levels.'
  }
]

const FaqModal = ({ open, onClose }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/70" aria-hidden onClick={onClose} />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative bg-gray-900 border border-gray-700 rounded-xl w-full max-w-2xl mx-4 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-white">Frequently Asked Questions</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">✕</button>
        </div>
        <div className="divide-y divide-gray-800">
          {faqs.map((item, idx) => (
            <div key={idx} className="py-4">
              <div className="text-white font-medium mb-2">{item.q}</div>
              <div className="text-gray-300 text-sm leading-relaxed">{item.a}</div>
            </div>
          ))}
        </div>
        <div className="mt-6 text-right">
          <button onClick={onClose} className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg">Close</button>
        </div>
      </motion.div>
    </div>
  );
}

export default FaqModal;


