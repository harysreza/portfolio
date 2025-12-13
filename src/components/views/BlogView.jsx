import React, { useState, useEffect } from 'react';
import Card from '../Card';
import { BsArrowRight } from 'react-icons/bs';
import { useTheme } from '../../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const BlogView = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const res = await fetch(`${API_URL}/api/articles`);
      if (!res.ok) throw new Error('Failed to fetch articles');
      const data = await res.json();
      setArticles(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const textPrimary = theme === 'retro' ? 'text-gray-900' : 'text-white';
  const textSecondary = theme === 'retro' ? 'text-gray-600' : 'text-gray-400';
  const cardClass = theme === 'retro' ? 'retro-card' : 'bg-gray-900/40 backdrop-blur-md border border-white/10 hover:border-white/20 shadow-xl';

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <p className={textSecondary}>Loading articles...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <p className={`${textSecondary} mb-4`}>Failed to load articles: {error}</p>
        <button onClick={fetchArticles} className="text-indigo-400 hover:underline">
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <div className="mb-12">
        <h1 className={`text-4xl md:text-5xl font-bold ${textPrimary} mb-4`}>Tech Articles</h1>
        <p className={`${textSecondary} max-w-2xl`}>
          Thoughts on frontend development, design trends, and the ever-evolving web ecosystem.
        </p>
      </div>

      {articles.length === 0 ? (
        <div className="text-center py-12">
          <p className={textSecondary}>No articles published yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8">
          {articles.map((article) => (
            <Card 
              key={article.id} 
              onClick={() => navigate(`/blog/${article.slug}`)}
              className={`p-0 flex flex-col md:flex-row overflow-hidden group transition-colors cursor-pointer ${cardClass}`}
            >
              <div className={`w-full md:w-1/3 h-64 md:h-auto relative overflow-hidden ${theme === 'retro' ? 'border-b-2 md:border-b-0 md:border-r-2 border-black' : ''}`}>
                <img 
                  src={article.image || 'https://via.placeholder.com/400x300?text=No+Image'} 
                  alt={article.title} 
                  className={`w-full h-full object-cover transform transition-transform duration-700 ${theme === 'retro' ? 'grayscale group-hover:grayscale-0' : 'group-hover:scale-105'}`} 
                />
              </div>
              <div className="flex-1 p-8 flex flex-col justify-center">
                <div className="flex items-center gap-4 text-xs font-medium uppercase tracking-wider mb-4">
                  <span className={`${theme === 'retro' ? 'text-orange-600' : 'text-indigo-400'}`}>{article.category}</span>
                  <span className={textSecondary}>•</span>
                  <span className={textSecondary}>{new Date(article.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                  <span className={textSecondary}>•</span>
                  <span className={textSecondary}>{article.readTime || 'N/A'}</span>
                </div>
                <h2 className={`text-2xl font-bold mb-4 transition-colors ${textPrimary} ${theme === 'retro' ? 'group-hover:text-orange-600' : 'group-hover:text-indigo-400'}`}>
                  {article.title}
                </h2>
                <p className={`${textSecondary} leading-relaxed mb-6`}>
                  {article.excerpt}
                </p>
                <button 
                  onClick={() => navigate(`/blog/${article.slug}`)}
                  className={`flex items-center gap-2 font-medium transition-colors self-start ${theme === 'retro' ? 'text-black hover:text-orange-600' : 'text-white hover:text-indigo-400'}`}
                >
                  Read Article <BsArrowRight />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default BlogView;

