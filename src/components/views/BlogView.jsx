import React from 'react';
import Card from '../Card';
import { BsArrowRight } from 'react-icons/bs';
import { articles } from '../../constants/articles';
import { useTheme } from '../../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

const BlogView = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();

  const textPrimary = theme === 'retro' ? 'text-gray-900' : 'text-white';
  const textSecondary = theme === 'retro' ? 'text-gray-600' : 'text-gray-400';
  const cardClass = theme === 'retro' ? 'retro-card' : 'bg-gray-900/40 backdrop-blur-md border border-white/10 hover:border-white/20 shadow-xl';

  return (
    <div className="space-y-12">
      <div className="mb-12">
        <h1 className={`text-4xl md:text-5xl font-bold ${textPrimary} mb-4`}>Tech Articles</h1>
        <p className={`${textSecondary} max-w-2xl`}>
          Thoughts on frontend development, design trends, and the ever-evolving web ecosystem.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {articles.map((article) => (
           <Card 
                key={article.id} 
                onClick={() => navigate(`/blog/${article.id}`)}
                className={`p-0 flex flex-col md:flex-row overflow-hidden group transition-colors cursor-pointer ${cardClass}`}
            >
               <div className={`w-full md:w-1/3 h-64 md:h-auto relative overflow-hidden ${theme === 'retro' ? 'border-b-2 md:border-b-0 md:border-r-2 border-black' : ''}`}>
                    <img 
                        src={article.image} 
                        alt={article.title} 
                        className={`w-full h-full object-cover transform transition-transform duration-700 ${theme === 'retro' ? 'grayscale group-hover:grayscale-0' : 'group-hover:scale-105'}`} 
                    />
               </div>
               <div className="flex-1 p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-4 text-xs font-medium uppercase tracking-wider mb-4">
                        <span className={`${theme === 'retro' ? 'text-orange-600' : 'text-indigo-400'}`}>{article.category}</span>
                        <span className={textSecondary}>•</span>
                        <span className={textSecondary}>{article.date}</span>
                        <span className={textSecondary}>•</span>
                        <span className={textSecondary}>{article.readTime}</span>
                    </div>
                    <h2 className={`text-2xl font-bold mb-4 transition-colors ${textPrimary} ${theme === 'retro' ? 'group-hover:text-orange-600' : 'group-hover:text-indigo-400'}`}>
                        {article.title}
                    </h2>
                    <p className={`${textSecondary} leading-relaxed mb-6`}>
                        {article.excerpt}
                    </p>
                    <button 
                        onClick={() => navigate(`/blog/${article.id}`)}
                        className={`flex items-center gap-2 font-medium transition-colors self-start ${theme === 'retro' ? 'text-black hover:text-orange-600' : 'text-white hover:text-indigo-400'}`}
                    >
                        Read Article <BsArrowRight />
                    </button>
               </div>
           </Card>
        ))}
      </div>
    </div>
  );
};

export default BlogView;
