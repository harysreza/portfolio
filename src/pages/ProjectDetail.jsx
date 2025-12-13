import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BsArrowLeft } from 'react-icons/bs';
import ProjectsView from '../components/views/ProjectsView';
import AboutView from '../components/views/AboutView';
import BlogView from '../components/views/BlogView';
import SkillsView from '../components/views/SkillsView';
import ContactView from '../components/views/ContactView';

import { useTheme } from '../context/ThemeContext';

const ProjectDetail = () => {
  const { id } = useParams();
  const { theme } = useTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const renderContent = () => {
    switch(id) {
        case 'projects':
            return <ProjectsView />;
        case 'profile':
            return <AboutView />;
        case 'blog':
            return <BlogView />;
        case 'skills':
            return <SkillsView />;
        case 'contact':
            return <ContactView />;
        default:
            return (
                <div className="text-center py-20">
                    <h2 className={`text-2xl font-bold mb-4 ${theme === 'retro' ? 'text-gray-900' : 'text-white'}`}>Content Not Found</h2>
                    <p className="text-gray-400">The requested section "{id}" does not exist yet.</p>
                </div>
            );
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto py-12 px-6 md:px-12"
    >
      <Link to="/" className={`inline-flex items-center gap-2 mb-12 transition-colors group ${theme === 'retro' ? 'text-gray-800 hover:text-black' : 'text-gray-500 hover:text-white'}`}>
        <span className={`p-3 rounded-full transition-colors ${theme === 'retro' ? 'bg-orange-200 text-black border-2 border-black group-hover:bg-orange-300' : 'bg-gray-900/40 backdrop-blur-md border border-white/10 group-hover:border-white/20 text-white'}`}>
            <BsArrowLeft size={20} />
        </span>
        <span className="text-sm font-medium uppercase tracking-wider">Back to Home</span>
      </Link>

      {renderContent()}
    </motion.div>
  );
};

export default ProjectDetail;
