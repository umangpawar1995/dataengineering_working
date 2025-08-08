import React from 'react';
import { motion } from 'framer-motion';
 import QuestionCard from'./QuestionCard';

const QuestionGrid = ({ questions, loading, onVote, user }) => {
  if (loading) {
    return (
      <div className="grid gap-6 md:grid-cols-1">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-gray-800/30 rounded-lg p-6 animate-pulse">
            <div className="h-6 bg-gray-700 rounded mb-4"></div>
            <div className="h-4 bg-gray-700 rounded mb-2"></div>
            <div className="h-4 bg-gray-700 rounded w-3/4"></div>
          </div>
        ))}
      </div>
    )
  }

  if (!questions || questions.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-12"
      >
        <div className="text-gray-400 mb-4">
          <svg className="w-24 h-24 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">No Questions Found</h3>
        <p className="text-gray-400">Try adjusting your search or filters to see more results.</p>
      </motion.div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-gray-400">
          Showing {questions.length} question{questions.length !== 1 ? 's' : ''}
          {!user && questions.length >= 15 && (
            <span className="text-purple-300 ml-2">
              (Limited view - sign in for more)
            </span>
          )}
        </p>
      </div>

      {/* Questions List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-6"
      >
        {questions.map((question, index) => (
          <motion.div
            key={question.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <QuestionCard
              question={question}
              onVote={onVote}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default QuestionGrid