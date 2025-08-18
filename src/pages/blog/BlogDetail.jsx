import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, User, ArrowLeft } from 'lucide-react';
import { blogService } from '../../services/blogService';
import MainHeader from '../../components/ui/MainHeader';

const BlogDetail = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await blogService.getBlogBySlug(slug);
        setBlog(data);
        if (data?.id) {
          const comm = await blogService.getBlogComments(data.id);
          setComments(comm);
        }
      } catch (err) {
        setError('Blog not found.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-white">Loading blog...</p>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl text-white mb-4">{error || 'Blog not found'}</h1>
          <Link to="/blog" className="text-purple-400 hover:text-purple-300">Back to Blog</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <MainHeader />
      <div className="container mx-auto px-4 pt-24 pb-8">
        <Link to="/blog" className="inline-flex items-center text-purple-400 hover:text-purple-300 mb-6">
          <ArrowLeft size={18} className="mr-2" /> Back to Blog
        </Link>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-lg p-6"
        >
          <h1 className="text-3xl font-bold text-white mb-3">{blog.title}</h1>
          <div className="flex items-center gap-4 text-sm text-gray-400 mb-6">
            <div className="flex items-center gap-1">
              <User size={14} />
              <span>{blog?.user_profiles?.full_name || 'Anonymous'}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock size={14} />
              <span>{blog?.read_time || 5} min read</span>
            </div>
          </div>

          {blog?.featured_image && (
            <img src={blog.featured_image} alt={blog.title} className="w-full rounded-lg mb-6" />
          )}

          <div className="prose prose-invert max-w-none">
            <p className="whitespace-pre-wrap text-gray-200">{blog.content}</p>
          </div>
        </motion.article>

        <section className="mt-8">
          <h2 className="text-xl text-white font-semibold mb-4">Comments</h2>
          <div className="space-y-4">
            {comments?.length ? comments.map(c => (
              <div key={c.id} className="bg-gray-800/50 border border-gray-700/50 rounded-lg p-4">
                <div className="text-sm text-gray-400 mb-2">{c?.user_profiles?.full_name || 'User'}</div>
                <div className="text-gray-200 whitespace-pre-wrap">{c.content}</div>
              </div>
            )) : (
              <p className="text-gray-400">No comments yet.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default BlogDetail;


