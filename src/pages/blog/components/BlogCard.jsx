import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, User, Heart, Eye, MessageSquare, Bookmark } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { blogService } from '../../../services/blogService';
import { useAuth } from '../../../contexts/AuthContext';
import { Link } from 'react-router-dom';

const BlogCard = ({ blog, user }) => {
  const { user: authUser } = useAuth()
  const [isLiked, setIsLiked] = useState(false)
  const [likesCount, setLikesCount] = useState(blog?.likes_count || 0)
  const [isLiking, setIsLiking] = useState(false)
  const [isBookmarking, setIsBookmarking] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)

  useEffect(() => {
    if (authUser && blog?.id) {
      checkUserLike()
      checkBookmark()
    }
  }, [authUser, blog?.id])

  const checkUserLike = async () => {
    try {
      const liked = await blogService?.checkUserLike(blog?.id)
      setIsLiked(liked)
    } catch (error) {
      // Ignore error
    }
  }

  const checkBookmark = async () => {
    try {
      const items = await blogService.getMyBookmarkedBlogs()
      setIsBookmarked(!!items.find(b => b.id === blog.id))
    } catch (_) {}
  }

  const toggleBookmark = async (e) => {
    e?.preventDefault()
    if (!authUser || isBookmarking) return
    setIsBookmarking(true)
    try {
      const res = await blogService.toggleBookmark(blog.id)
      setIsBookmarked(res?.action === 'added')
    } finally {
      setIsBookmarking(false)
    }
  }

  const handleLike = async (e) => {
    e?.preventDefault()
    if (!authUser || isLiking) return
    
    setIsLiking(true)
    try {
      const result = await blogService?.toggleBlogLike(blog?.id)
      setIsLiked(result?.action === 'liked')
      setLikesCount(prev => result?.action === 'liked' ? prev + 1 : prev - 1)
    } catch (error) {
      // Handle error
    } finally {
      setIsLiking(false)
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
    return colors?.[techStack] || 'text-gray-400 bg-gray-900/20';
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-lg overflow-hidden hover:border-purple-500/30 transition-all duration-300 group"
    >
      {/* Featured Image */}
      {blog?.featured_image && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={blog?.featured_image}
            alt={blog?.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
      )}
      <div className="p-6">
        {/* Category & Tech Stack */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {blog?.categories && (
            <span 
              className="px-2 py-1 rounded text-xs font-medium"
              style={{ 
                backgroundColor: `${blog?.categories?.color_code}20`,
                color: blog?.categories?.color_code 
              }}
            >
              {blog?.categories?.name}
            </span>
          )}
          
          <span className={`px-2 py-1 rounded text-xs ${getTechStackColor(blog?.tech_stack)}`}>
            {blog?.tech_stack?.replace('_', ' ')}
          </span>

          {blog?.is_featured && (
            <span className="px-2 py-1 rounded text-xs bg-yellow-900/20 text-yellow-400">
              Featured
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-purple-300 transition-colors">
          {blog?.title}
        </h3>

        {/* Excerpt */}
        <p className="text-gray-300 mb-4 line-clamp-3">
          {blog?.excerpt}
        </p>

        {/* Author & Meta */}
        <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <User size={14} />
              <span>{blog?.user_profiles?.full_name || 'Anonymous'}</span>
            </div>
            
            <div className="flex items-center gap-1">
              <Clock size={14} />
              <span>{blog?.read_time || 5} min read</span>
            </div>
          </div>

          <span className="text-gray-500">
            {blog?.published_at ? 
              formatDistanceToNow(new Date(blog.published_at), { addSuffix: true }) 
              : 'Recently'
            }
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-700/50">
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <div className="flex items-center gap-1">
              <Eye size={14} />
              <span>{blog?.views_count || 0}</span>
            </div>
            
            <button
              onClick={handleLike}
              disabled={!authUser || isLiking}
              className={`flex items-center gap-1 transition-colors ${
                isLiked 
                  ? 'text-red-400' :'hover:text-red-400'
              } ${!authUser ? 'cursor-not-allowed opacity-50' : ''}`}
              title={!authUser ? 'Sign in to like' : isLiked ? 'Unlike' : 'Like'}
            >
              <Heart size={14} className={isLiked ? 'fill-current' : ''} />
              <span>{likesCount}</span>
            </button>
            
            <div className="flex items-center gap-1">
              <MessageSquare size={14} />
              <span>Comments</span>
            </div>
            <button
              onClick={toggleBookmark}
              disabled={!authUser || isBookmarking}
              className={`flex items-center gap-1 transition-colors ${
                isBookmarked ? 'text-yellow-400' : 'hover:text-yellow-400'
              } ${!authUser ? 'cursor-not-allowed opacity-50' : ''}`}
              title={!authUser ? 'Sign in to bookmark' : isBookmarked ? 'Remove bookmark' : 'Bookmark'}
            >
              <Bookmark size={14} className={isBookmarked ? 'fill-current' : ''} />
            </button>
          </div>

          <Link to={`/blog/${blog?.slug}`} className="text-purple-400 hover:text-purple-300 font-medium text-sm transition-colors">
            Read More →
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default BlogCard