import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, ThumbsUp, ThumbsDown, User, Clock, Bookmark } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';
import AuthModal from '../../../components/ui/AuthModal';
import { questionService } from '../../../services/questionService';
import { formatDistanceToNow } from 'date-fns';

const QuestionCard = ({ question, onVote }) => {
  const { user } = useAuth()
  const [isExpanded, setIsExpanded] = useState(false)
  const [userVote, setUserVote] = useState(null)
  const [isVoting, setIsVoting] = useState(false)
  const [bookmarking, setBookmarking] = useState(false)
  const [bookmarked, setBookmarked] = useState(false)
  const [showAuth, setShowAuth] = useState(false)

  useEffect(() => {
    if (user && question?.id) {
      loadUserVote()
    }
  }, [user, question?.id])

  const loadUserVote = async () => {
    try {
      const vote = await questionService.getUserVote(question.id)
      setUserVote(vote)
    } catch (error) {
      // Ignore error - user might not have voted
    }
  }

  const toggleBookmark = async () => {
    if (!user) { setShowAuth(true); return }
    setBookmarking(true)
    try {
      const res = await questionService.toggleBookmark(question.id)
      setBookmarked(res?.action === 'added')
    } finally {
      setBookmarking(false)
    }
  }

  const handleVote = async (voteType) => {
    if (!user) { setShowAuth(true); return }
    
    setIsVoting(true)
    try {
      await questionService.voteQuestion(question.id, voteType)
      
      // Update local vote state
      if (userVote === voteType) {
        setUserVote(null) // Removed vote
      } else {
        setUserVote(voteType) // New or changed vote
      }
      
      // Notify parent component
      onVote?.(question.id, voteType)
    } catch (error) {
      // Error handling done in parent
    } finally {
      setIsVoting(false)
    }
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner':
        return 'text-green-400 bg-green-900/20 border-green-500/30';
      case 'intermediate':
        return 'text-yellow-400 bg-yellow-900/20 border-yellow-500/30';
      case 'advanced':
        return 'text-red-400 bg-red-900/20 border-red-500/30';
      default:
        return 'text-gray-400 bg-gray-900/20 border-gray-500/30';
    }
  }

  const getTechStackColor = (techStack) => {
    const colors = {
      sql: 'text-blue-400 bg-blue-900/20',
      python: 'text-green-400 bg-green-900/20',
      snowflake: 'text-cyan-400 bg-cyan-900/20',
      data_warehousing: 'text-purple-400 bg-purple-900/20',
      spark: 'text-orange-400 bg-orange-900/20',
      airflow: 'text-indigo-400 bg-indigo-900/20'
    }
    return colors[techStack] || 'text-gray-400 bg-gray-900/20'
  }

  return (
    <>
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-lg p-6 hover:border-purple-500/30 transition-all duration-300"
    >
      {/* Question Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-2 leading-tight">
            <a href={`/questions/${question?.id}`} className="hover:text-purple-300 transition-colors">
              {question?.title}
            </a>
          </h3>
          
          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className={`px-2 py-1 rounded border ${getDifficultyColor(question?.difficulty)}`}>
              {question?.difficulty}
            </span>
            
            <span className={`px-2 py-1 rounded ${getTechStackColor(question?.tech_stack)}`}>
              {question?.tech_stack?.replace('_', ' ')}
            </span>

            {question?.categories && (
              <span 
                className="px-2 py-1 rounded text-xs"
                style={{ 
                  backgroundColor: `${question.categories.color_code}20`,
                  color: question.categories.color_code 
                }}
              >
                {question.categories.name}
              </span>
            )}
          </div>
        </div>

        {/* Voting / Bookmark Section */}
        <div className="flex flex-col items-center gap-2 ml-4">
          <button
            onClick={() => handleVote('upvote')}
            disabled={!user || isVoting}
            className={`p-2 rounded transition-colors ${
              userVote === 'upvote' ? 'text-green-400 bg-green-900/30' : 'text-gray-400 hover:text-green-400 hover:bg-green-900/20'
            } ${!user ? 'cursor-not-allowed opacity-50' : ''}`}
            title={!user ? 'Sign in to vote' : 'Upvote'}
          >
            <ThumbsUp size={18} />
          </button>
          
          <span className="text-sm font-medium text-white flex items-center gap-1">
            {(question?.upvotes || 0) - (question?.downvotes || 0)}
            {userVote === 'upvote' && <span className="text-green-400" title="You upvoted">▲</span>}
            {userVote === 'downvote' && <span className="text-red-400" title="You downvoted">▼</span>}
          </span>
          
          <button
            onClick={() => handleVote('downvote')}
            disabled={!user || isVoting}
            className={`p-2 rounded transition-colors ${
              userVote === 'downvote' 
                ? 'text-red-400 bg-red-900/30' : 'text-gray-400 hover:text-red-400 hover:bg-red-900/20'
            } ${!user ? 'cursor-not-allowed opacity-50' : ''}`}
            title={!user ? 'Sign in to vote' : 'Downvote'}
          >
            <ThumbsDown size={18} />
          </button>
          <button
            onClick={toggleBookmark}
            disabled={!user || bookmarking}
            className={`p-2 rounded transition-colors ${bookmarked ? 'text-yellow-400 bg-yellow-900/30' : 'text-gray-400 hover:text-yellow-400 hover:bg-yellow-900/20'} ${!user ? 'cursor-not-allowed opacity-50' : ''}`}
            title={!user ? 'Sign in to bookmark' : bookmarked ? 'Remove bookmark' : 'Bookmark'}
          >
            <Bookmark size={18} />
          </button>
        </div>
      </div>

      {/* Question Preview */}
      <p className="text-gray-300 mb-4 line-clamp-2">
        {question?.question_text}
      </p>

      {/* Expand/Collapse Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors mb-4"
      >
        {isExpanded ? (
          <>
            <ChevronUp size={18} />
            Show Less
          </>
        ) : (
          <>
            <ChevronDown size={18} />
            Show Answer
          </>
        )}
      </button>

      {/* Expanded Content */}
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="border-t border-gray-700/50 pt-4"
        >
          <div className="mb-4">
            <h4 className="text-white font-medium mb-2">Question:</h4>
            <p className="text-gray-300 whitespace-pre-wrap">
              {question?.question_text}
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-2">Answer:</h4>
            <p className="text-gray-300 whitespace-pre-wrap">
              {question?.answer_text}
            </p>
          </div>
        </motion.div>
      )}

      {/* Question Footer */}
      <div className="flex items-center justify-between text-sm text-gray-500 mt-4 pt-4 border-t border-gray-700/50">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <User size={14} />
            <span>{question?.user_profiles?.full_name || 'Anonymous'}</span>
          </div>
          
          <div className="flex items-center gap-1">
            <Clock size={14} />
            <span>
              {question?.created_at ? 
                formatDistanceToNow(new Date(question.created_at), { addSuffix: true }) 
                : 'Recently'
              }
            </span>
          </div>
        </div>

        {!user && (
          <span className="text-purple-400 text-xs">
            Sign in to vote & contribute
          </span>
        )}
      </div>
    </motion.div>
    {showAuth && (
      <AuthModal open={showAuth} onClose={() => setShowAuth(false)} initialMode="login" />
    )}
    </>
  )
}

export default QuestionCard