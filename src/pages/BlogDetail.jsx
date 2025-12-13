import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { BsArrowLeft, BsCalendar, BsClock, BsTag } from 'react-icons/bs';
import { marked } from 'marked';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const BlogDetail = () => {
  const { id: slug } = useParams();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchArticle();
  }, [slug]);

  const fetchArticle = async () => {
    try {
      const res = await fetch(`${API_URL}/api/articles/${slug}`);
      if (!res.ok) throw new Error('Article not found');
      const data = await res.json();
      setArticle(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const textPrimary = theme === 'retro' ? 'text-gray-900' : 'text-white';
  const textSecondary = theme === 'retro' ? 'text-gray-600' : 'text-gray-400';

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <p className={textSecondary}>Loading article...</p>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <h2 className={`text-2xl font-bold ${textPrimary}`}>Article Not Found</h2>
        <button 
          onClick={() => navigate('/')}
          className={`mt-4 flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${theme === 'retro' ? 'bg-black text-white hover:bg-gray-800' : 'bg-white/10 text-white hover:bg-white/20'}`}
        >
          <BsArrowLeft /> Back to Home
        </button>
      </div>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className={`max-w-5xl mx-auto py-12 px-6 md:px-0`}
    >
      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)}
        className={`cursor-pointer inline-flex items-center gap-2 mb-8 transition-colors group ${theme === 'retro' ? 'text-gray-800 hover:text-black' : 'text-gray-500 hover:text-white'}`}
      >
        <span className={`p-3 rounded-full transition-colors ${theme === 'retro' ? 'bg-orange-200 text-black border-2 border-black group-hover:bg-orange-300' : 'bg-gray-900/40 backdrop-blur-md border border-white/10 group-hover:border-white/20 text-white'}`}>
          <BsArrowLeft size={20} />
        </span>
        <span className="text-sm font-medium uppercase tracking-wider">Back</span>
      </button>

      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium uppercase tracking-wider mb-4">
          <span className={`flex items-center gap-1 ${theme === 'retro' ? 'text-orange-600' : 'text-indigo-400'}`}>
            <BsTag /> {article.category}
          </span>
          <span className={`flex items-center gap-1 ${textSecondary}`}>
            <BsCalendar /> {formatDate(article.createdAt)}
          </span>
          <span className={`flex items-center gap-1 ${textSecondary}`}>
            <BsClock /> {article.readTime || 'N/A'}
          </span>
        </div>
        <h1 className={`text-3xl md:text-5xl font-bold ${textPrimary} mb-6 leading-tight`}>
          {article.title}
        </h1>
      </div>

      {/* Featured Image */}
      {article.image && (
        <div className={`w-full aspect-video rounded-2xl overflow-hidden mb-12 shadow-xl ${theme === 'retro' ? 'border-2 border-black' : 'border border-white/10'}`}>
          <img 
            src={article.image} 
            alt={article.title} 
            className={`w-full h-full object-cover ${theme === 'retro' ? '' : 'opacity-90'}`}
          />
        </div>
      )}

      {/* Content */}
      <div 
        className={`prose prose-2xl max-w-none tracking-wide leading-loose text-xl
          ${theme === 'retro' 
            ? 'prose-headings:font-bold prose-headings:text-gray-900 prose-p:text-gray-800 prose-li:text-gray-800 prose-strong:text-black prose-a:text-orange-600 prose-li:marker:text-orange-600' 
            : 'prose-invert prose-headings:text-white prose-p:text-gray-200 prose-li:text-gray-300 prose-strong:text-white prose-a:text-indigo-400 prose-li:marker:text-indigo-500'
          }
          prose-p:leading-loose prose-li:leading-loose
        `}
        dangerouslySetInnerHTML={{ __html: article.contentHtml || marked(article.content || '') }}
      />
    </motion.div>
  );
};

export default BlogDetail;

