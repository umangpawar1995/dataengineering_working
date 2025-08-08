import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { questionService } from '../../services/questionService';
 
 import FilterSidebar from'./components/FilterSidebar';
 import SearchBar from'./components/SearchBar';
import SortDropdown from './components/SortDropdown';
 import QuestionGrid from'./components/QuestionGrid';
import AuthenticationPrompt from '../../components/ui/AuthenticationPrompt';
import MainHeader from '../../components/ui/MainHeader';
import SubmitQuestionModal from './components/SubmitQuestionModal';

const QuestionsPreparationHub = () => {
  const { user, loading: authLoading } = useAuth()
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState({
    techStack: 'all',
    difficulty: 'all',
    search: '',
    sortBy: 'newest'
  })
  const [showSubmit, setShowSubmit] = useState(false)

  useEffect(() => {
    // read tech from query param
    const params = new URLSearchParams(window.location.search)
    const tech = params.get('tech')
    if (tech && filters.techStack !== tech) {
      setFilters(prev => ({ ...prev, techStack: tech }))
    }
    loadQuestions()
  }, [filters, user])

  const loadQuestions = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const questionFilters = {
        techStack: filters.techStack,
        difficulty: filters.difficulty,
        search: filters.search,
        // Limit questions for non-authenticated users
        limit: !user ? 15 : undefined
      }
      
      const data = await questionService.getApprovedQuestions(questionFilters)
      
      // Sort questions based on sortBy filter
      let sortedData = [...data]
      switch (filters.sortBy) {
        case 'oldest':
          sortedData.sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
          break
        case 'mostLiked':
          sortedData.sort((a, b) => (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes))
          break
        case 'newest':
        default:
          sortedData.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
          break
      }
      
      setQuestions(sortedData)
    } catch (err) {
      setError('Failed to load questions. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
  }

  const handleVote = async (questionId, voteType) => {
    if (!user) {
      return // Should show login prompt
    }

    try {
      await questionService.voteQuestion(questionId, voteType)
      // Refresh questions to get updated vote counts
      loadQuestions()
    } catch (err) {
      setError('Failed to vote. Please try again.')
    }
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600 mx-auto"></div>
          <p className="text-white mt-4">Loading questions...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <MainHeader />
      {/* Header Section */}
      <div className="bg-gradient-to-r from-purple-900 via-purple-800 to-indigo-900 pt-20 pb-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Questions & Preparation
            </h1>
            <p className="text-xl text-purple-200 max-w-3xl mx-auto">
              Master your data engineering interviews with curated questions from industry experts
            </p>
          </motion.div>

          {/* Search and Sort Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col lg:flex-row gap-4 items-center justify-between"
          >
            <SearchBar
              value={filters.search}
              onChange={(search) => handleFilterChange({ search })}
              placeholder="Search questions..."
            />
            <div className="flex gap-4 items-stretch">
              <SortDropdown
                currentSort={filters.sortBy}
                onSortChange={(sortBy) => handleFilterChange({ sortBy })}
              />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:w-1/4"
          >
            <FilterSidebar
              filters={filters}
              onFilterChange={(category, values) => {
                if (category === 'techStack') {
                  handleFilterChange({ techStack: values?.[0] || 'all' })
                } else if (category === 'difficulty') {
                  handleFilterChange({ difficulty: values?.[0] || 'all' })
                }
              }}
              onClearFilters={() => setFilters({ ...filters, techStack: 'all', difficulty: 'all' })}
            />
            {user && (
              <div className="mt-6">
                <div className="bg-gradient-to-r from-purple-900/30 to-indigo-900/30 rounded-lg p-4 border border-purple-500/20">
                  <h3 className="text-white font-semibold mb-2">Contribute to Community</h3>
                  <p className="text-purple-200 text-sm mb-3">Submit a question to help others prepare.</p>
                  <button onClick={() => setShowSubmit(true)} className="w-full bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg">Submit a Question</button>
                </div>
              </div>
            )}
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:w-3/4"
          >
            {/* User Access Info */}
            {!user && (
              <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400">⚠️</span>
                  <p className="text-yellow-200">
                    <strong>Limited Access:</strong> You can view 15 questions without signing up. 
                    <span className="text-purple-300"> Sign in to access all {questions?.length}+ questions!</span>
                  </p>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4 mb-6">
                <p className="text-red-200">{error}</p>
              </div>
            )}

            {/* Questions Grid */}
            <QuestionGrid
              questions={questions}
              loading={loading}
              onVote={handleVote}
              user={user}
            />

            {/* Authentication Prompt for Non-Users */}
            {!user && questions?.length >= 15 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="mt-12"
              >
                <AuthenticationPrompt
                  title="Unlock All Questions"
                  description={`Access ${questions?.length}+ interview questions, contribute your own questions, and vote on community content.`}
                  benefits={[
                    'View all interview questions',
                    'Contribute questions for approval',
                    'Vote and engage with community',
                    'Track your preparation progress'
                  ]}
                />
              </motion.div>
            )}

            {/* Contribute CTA moved to left sidebar; modal remains here */}
            {showSubmit && (
              <SubmitQuestionModal open={showSubmit} onClose={() => setShowSubmit(false)} onSubmitted={() => setShowSubmit(false)} />
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default QuestionsPreparationHub