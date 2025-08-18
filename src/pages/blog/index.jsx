import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { blogService } from '../../services/blogService';
 import BlogHero from'./components/BlogHero';
 import BlogFilters from'./components/BlogFilters';
 import BlogGrid from'./components/BlogGrid';
 import BlogSidebar from'./components/BlogSidebar';
 import LoadMoreButton from'./components/LoadMoreButton';
import AuthenticationPrompt from '../../components/ui/AuthenticationPrompt';
import MainHeader from '../../components/ui/MainHeader';
import SubmitBlogModal from './components/SubmitBlogModal';
import AuthModal from '../../components/ui/AuthModal';

const BlogPage = () => {
  const { user, loading: authLoading } = useAuth()
  const [blogs, setBlogs] = useState([])
  const [featuredBlogs, setFeaturedBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState({
    techStack: 'all',
    search: '',
    sortBy: 'newest'
  })
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [showSubmit, setShowSubmit] = useState(false)
  const [showAuth, setShowAuth] = useState(false)

  useEffect(() => {
    loadBlogs(true) // Reset on filter change
  }, [filters])

  useEffect(() => {
    if (!authLoading) {
      loadFeaturedBlogs()
    }
  }, [authLoading])

  const loadBlogs = async (reset = false) => {
    try {
      if (reset) {
        setLoading(true)
        setPage(1)
      }
      
      setError(null)
      
      const blogFilters = {
        ...filters,
        limit: 12 * (reset ? 1 : page)
      }
      
      // unauthed limit to 5
      const limitedFilters = !user ? { ...blogFilters, limit: Math.min(blogFilters.limit || 12, 5) } : blogFilters
      const data = await blogService.getPublishedBlogs(limitedFilters)
      // client-side sort
      let sorted = [...data]
      if (filters.sortBy === 'popular') {
        sorted.sort((a,b) => (b.likes_count||0) - (a.likes_count||0))
      } else if (filters.sortBy === 'trending') {
        sorted.sort((a,b) => (b.views_count||0) - (a.views_count||0))
      } else if (filters.sortBy === 'newest') {
        sorted.sort((a,b) => new Date(b.published_at||b.created_at) - new Date(a.published_at||a.created_at))
      }
      
      if (reset) {
        setBlogs(sorted)
      } else {
        setBlogs(prev => [...prev, ...sorted.slice(prev.length)])
      }
      
      setHasMore(user ? sorted.length === limitedFilters.limit : false)
    } catch (err) {
      setError('Failed to load blogs. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  const loadFeaturedBlogs = async () => {
    try {
      const data = await blogService.getPublishedBlogs({ 
        featured: true, 
        limit: 3 
      })
      setFeaturedBlogs(data)
    } catch (err) {
      // Ignore featured blogs error
    }
  }

  const loadMore = () => {
    setPage(prev => prev + 1)
    loadBlogs(false)
  }

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600 mx-auto"></div>
          <p className="text-white mt-4">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <MainHeader />
      {/* Hero Section */}
      <BlogHero featuredBlogs={featuredBlogs} />

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="lg:w-2/3">
            {/* Filters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <BlogFilters
                filters={filters}
                onChange={handleFilterChange}
                isAuthenticated={!!user}
                totalPosts={blogs?.length || 0}
                onWriteArticle={() => (user ? setShowSubmit(true) : setShowAuth(true))}
              />
            </motion.div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4 mb-6">
                <p className="text-red-200">{error}</p>
              </div>
            )}

            {/* Blog Grid */}
            <BlogGrid blogs={blogs} loading={loading} user={user} />

            {/* Load More */}
            {hasMore && !loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-8 text-center"
              >
                <LoadMoreButton onClick={loadMore} />
              </motion.div>
            )}

            {/* Contribute Section for Authenticated Users */}
            {user && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-12 bg-gradient-to-r from-purple-900/30 to-indigo-900/30 rounded-lg p-6 border border-purple-500/20"
              >
                <h3 className="text-2xl font-bold text-white mb-4">Share Your Expertise</h3>
                <p className="text-purple-200 mb-4">
                  Write technical blogs to help the data engineering community grow and learn.
                </p>
                <button onClick={() => setShowSubmit(true)} className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">Write a Blog Post</button>
              </motion.div>
            )}

            {/* Authentication Prompt for Non-Users */}
            {!user && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="mt-12"
              >
                <AuthenticationPrompt
                  title="Join Our Community"
                  description="Create an account to write blog posts, comment on articles, and engage with fellow data engineers."
                  benefits={[
                    'Write and publish blog posts',
                    'Comment on articles',
                    'Like and bookmark content',
                    'Follow other authors'
                  ]}
                />
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-1/3"
          >
            <BlogSidebar />
          </motion.div>
        </div>
      </div>
      {showSubmit && (
        <SubmitBlogModal open={showSubmit} onClose={() => setShowSubmit(false)} onSubmitted={() => setShowSubmit(false)} />
      )}
      {showAuth && (
        <AuthModal open={showAuth} onClose={() => setShowAuth(false)} initialMode="login" />
      )}
    </div>
  )
}

export default BlogPage