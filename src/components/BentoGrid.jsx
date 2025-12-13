import React, { useState, useEffect } from 'react';
import Card from './Card';
import { FaGithub, FaLinkedin, FaLaptopCode, FaHashtag, FaFileDownload, FaReact, FaNodeJs, FaCss3Alt, FaJs, FaHtml5 } from 'react-icons/fa';
import { SiNextdotjs, SiTailwindcss, SiRedux, SiMongodb } from 'react-icons/si';
import { BsArrowRight } from 'react-icons/bs';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const BentoGrid = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [latestArticle, setLatestArticle] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/api/articles`)
      .then(res => res.json())
      .then(data => {
        if (data.length > 0) {
          setLatestArticle(data[0]);
        }
      })
      .catch(err => console.error('Failed to fetch articles:', err));
  }, []);

  const handleNavigation = (id) => {
    navigate(`/${id}`);
  };

  const servicesIcons = [
    { Icon: FaReact, color: 'text-blue-400' },
    { Icon: SiNextdotjs, color: 'text-white' },
    { Icon: SiTailwindcss, color: 'text-cyan-400' },
    { Icon: FaNodeJs, color: 'text-green-500' },
    { Icon: FaCss3Alt, color: 'text-blue-500' },
    { Icon: FaJs, color: 'text-yellow-400' },
    { Icon: SiRedux, color: 'text-purple-500' },
    { Icon: SiMongodb, color: 'text-green-400' },
    { Icon: FaHtml5, color: 'text-orange-500' },
  ];

  // Helper for dynamic classes
  const cardClass = (extra = '') => 
    theme === 'retro' 
      ? `retro-card ${extra}` 
      : `bg-gray-900/40 backdrop-blur-md border border-white/10 hover:border-white/20 shadow-xl ${extra}`;

  const textPrimary = theme === 'retro' ? 'text-gray-900' : 'text-white';
  const textSecondary = theme === 'retro' ? 'text-gray-600' : 'text-gray-500';
  const textAccent = theme === 'retro' ? 'text-orange-600' : 'text-indigo-500';

  return (
    <div className="relative mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-min">
      
          {/* Profile Card - 2x2 */}
          <Card onClick={() => handleNavigation('profile')} className={`lg:col-span-2 lg:row-span-2 p-8 flex flex-col justify-center items-center md:items-start ${cardClass()}`}>
            <div className="flex flex-col md:flex-row items-center gap-8 w-full">
                <div className="relative">
                    <div className={`w-40 h-40 rounded-tl-[30px] rounded-br-[30px] overflow-hidden shadow-2xl ${theme === 'retro' ? 'border-4 border-black' : 'bg-gradient-to-br from-blue-900 to-violet-900'}`}>
                        <img src="https://ui-avatars.com/api/?name=Hariz+Reza&background=random&size=256" alt="Profile" className={`w-full h-full object-cover ${theme === 'retro' ? '' : 'mix-blend-overlay opacity-80'}`} />
                    </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                    <p className={`${textSecondary} text-xs font-medium uppercase tracking-wide mb-1`}>A Frontend Developer</p>
                    <h2 className={`text-4xl font-bold ${textPrimary} mb-2 leading-tight`}>Hariz Mohamad Reza.</h2>
                    <p className={`${theme === 'retro' ? 'text-gray-700' : 'text-gray-400'} text-sm mb-4`}>I am a Software Engineer focused on Frontend Development based in Bandung, Jawa Barat, Indonesia.</p>
                    
                    {/* <button 
                        onClick={(e) => { e.stopPropagation(); window.open('/resume.pdf', '_blank'); }}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-colors ${theme === 'retro' ? 'retro-btn' : 'bg-gradient-to-r from-indigo-700 to-cyan-800 text-white border border-indigo-700 hover:scale-105 transition-transform duration-300 cursor-pointer'}`}
                    >
                        <FaFileDownload /> Download CV
                    </button> */}
                </div>
            </div>
            <div className={`absolute bottom-6 right-6 transition-colors ${theme === 'retro' ? 'text-black' : 'text-gray-600 group-hover:text-white'}`}>
                <BsArrowRight size={24} />
            </div>
          </Card>

          {/* Skills (Marquee) - 2x1 */}
          <Card onClick={() => handleNavigation('skills')} className={`lg:col-span-2 p-6 flex flex-col justify-between overflow-hidden relative ${cardClass()}`}>
            <div className="w-full overflow-hidden absolute top-10 left-0 right-0 opacity-40 pointer-events-none">
                <div className="flex gap-12 animate-marquee whitespace-nowrap min-w-full">
                    {servicesIcons.map((item, idx) => (
                        <div key={idx} className={`flex items-center justify-center ${theme === 'retro' ? 'text-black' : item.color}`}>
                            <item.Icon size={48} />
                        </div>
                    ))}
                    {servicesIcons.map((item, idx) => (
                        <div key={`dup-${idx}`} className={`flex items-center justify-center ${theme === 'retro' ? 'text-black' : item.color}`}>
                            <item.Icon size={48} />
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex justify-between items-center h-24 mb-4 text-3xl z-10 w-full">
            </div>
            
            <div className="z-10 mt-auto">
                <p className={`${textSecondary} text-xs uppercase font-medium mb-1`}>Specialization</p>
                <h3 className={`text-xl font-bold ${textPrimary}`}>Tech Stack</h3>
            </div>
            <div className={`absolute bottom-6 right-6 transition-colors z-10 ${theme === 'retro' ? 'text-black' : 'text-gray-600 group-hover:text-white'}`}>
                <BsArrowRight size={20} />
            </div>
          </Card>

          {/* Stats - 2x1 */}
          <Card className={`lg:col-span-2 p-8 flex items-center justify-between relative overflow-hidden group ${theme === 'retro' ? 'retro-card bg-[#eaddcf]' : 'bg-gray-900/40 backdrop-blur-md border-white/10'}`}>
            <div className={`absolute inset-0 transition-opacity ${theme === 'retro' ? 'bg-orange-100 opacity-0 group-hover:opacity-50' : 'bg-gradient-to-r from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100'}`} />
            
            <div className={`flex flex-col items-center justify-center gap-1 z-10 w-2/4 ${theme === 'retro' ? 'border-r-2 border-black' : 'border-r border-white/10'}`}>
                <h2 className={`text-4xl font-bold ${theme === 'retro' ? 'text-black' : 'text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400'}`}>03+</h2>
                <p className={`text-[10px] uppercase font-bold tracking-widest text-center ${theme === 'retro' ? 'text-gray-800' : 'text-gray-500'}`}>Years of Experience</p>
            </div>
            <div className={`flex flex-col items-center justify-center gap-1 z-10 w-2/4`}>
                <h2 className={`text-4xl font-bold ${theme === 'retro' ? 'text-black' : 'text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400'}`}>10+</h2>
                <p className={`text-[10px] uppercase font-bold tracking-widest text-center ${theme === 'retro' ? 'text-gray-800' : 'text-gray-500'}`}>Projects</p>
            </div>
          </Card>

          {/* Projects Showcase - 2x1 */}
          <Card onClick={() => handleNavigation('projects')} className={`lg:col-span-3 p-6 relative group overflow-hidden flex flex-col min-h-[280px] ${theme === 'retro' ? 'retro-card p-0' : 'bg-gray-900/40 backdrop-blur-md border border-white/10'}`}>
            {/* Background Image */}
            <div className={`absolute inset-0 ${theme === 'retro' ? 'm-2 border-2 border-black rounded-lg overflow-hidden' : ''}`}>
                <img 
                    src="https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=2672&auto=format&fit=crop" 
                    alt="Projects" 
                    className={`w-full h-full object-cover transition-transform duration-700 ${theme === 'retro' ? 'grayscale group-hover:grayscale-0' : 'opacity-60 group-hover:scale-105'}`}
                />
                <div className={`absolute inset-0 ${theme === 'retro' ? 'bg-orange-500/10' : 'bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent'}`} />
            </div>

            <div className="mt-auto flex justify-between items-end relative z-10 w-full p-2">
                <div className={`${theme === 'retro' ? 'bg-[#f3f0e6] border-2 border-black px-4 py-2 rounded shadow-[4px_4px_0px_0px_#000]' : ''}`}>
                    <p className={`${theme === 'retro' ? 'text-gray-800' : 'text-gray-200'} text-xs uppercase font-medium mb-1 drop-shadow-md`}>Showcase</p>
                    <h3 className={`text-3xl font-bold ${theme === 'retro' ? 'text-black' : 'text-white'} drop-shadow-md`}>Projects</h3>
                </div>
                <div className={`${theme === 'retro' ? 'text-black bg-white border-2 border-black p-2 rounded-full m-2' : 'text-gray-300 group-hover:text-white'} transition-colors pb-1`}>
                    <BsArrowRight size={28} />
                </div>
            </div>
          </Card>

          {/* Blog - 1x1 (Resized) */}
          <Card onClick={() => handleNavigation('blog')} className={`lg:col-span-1 p-6 relative group overflow-hidden flex flex-col justify-between min-h-[280px] ${cardClass()}`}>
            <div className={`absolute inset-0 ${theme === 'retro' ? 'hidden' : 'bg-gradient-to-br from-indigo-500/5 to-purple-500/5'}`} />
            
            <div className="relative z-10">
                <div className={`${theme === 'retro' ? 'bg-orange-200 border-2 border-black text-black' : 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-400'} rounded-full px-3 py-1 w-fit mb-4`}>
                    <span className="text-[10px] font-bold uppercase tracking-wider flex items-center gap-2">
                        <FaHashtag /> Latest
                    </span>
                </div>
                <h4 className={`text-lg font-bold ${textPrimary} mb-2 line-clamp-3 transition-colors ${theme === 'retro' ? 'group-hover:text-orange-600' : 'group-hover:text-indigo-400'}`}>
                    {latestArticle?.title || 'Loading...'}
                </h4>
            </div>

            <div className="relative z-10 flex justify-between items-end">
                <div>
                    <p className={`${textSecondary} text-[10px] uppercase font-medium mb-1`}>Blog</p>
                    <h3 className={`text-xl font-bold ${textPrimary}`}>Articles</h3>
                </div>
                <div className={`${theme === 'retro' ? 'text-black' : 'text-gray-600 group-hover:text-indigo-500'} transition-colors`}>
                    <BsArrowRight size={20} />
                </div>
            </div>
          </Card>

          {/* Let's Work Together & Socials */}
          <Card onClick={() => handleNavigation('contact')} className={`lg:col-span-4 p-8 relative overflow-hidden flex flex-col md:flex-row justify-between items-center group ${theme === 'retro' ? 'retro-card bg-[#eaddcf]' : 'bg-gray-900/60 backdrop-blur-xl border border-indigo-500/30 hover:border-indigo-500/50 shadow-2xl shadow-indigo-500/10'}`}>
                <div className="relative z-10">
                    <h2 className={`text-4xl md:text-6xl font-black ${textPrimary} leading-none mt-2 md:mt-0 tracking-tight`}>
                        Let's work <br/><span className={`${theme === 'retro' ? 'text-black inline-block border-b-4 border-orange-500' : 'text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400'}`}>together.</span>
                    </h2>
                </div>
                
                <div className="flex items-center gap-6 mt-8 md:mt-0 relative z-10">
                    {/* Social Icons merged here */}
                    <div 
                        className={`w-14 h-14 rounded-full flex items-center justify-center transition-all cursor-pointer transform hover:scale-110 ${theme === 'retro' ? 'retro-btn' : 'bg-gray-800 text-white border border-gray-700 hover:bg-white hover:text-black shadow-lg'}`}
                        onClick={(e) => { e.stopPropagation(); window.open('https://www.linkedin.com/in/harizreza/', '_blank'); }}
                    >
                        <FaLinkedin size={24} />
                    </div>
                    <div 
                        className={`w-14 h-14 rounded-full flex items-center justify-center transition-all cursor-pointer transform hover:scale-110 ${theme === 'retro' ? 'retro-btn' : 'bg-gray-800 text-white border border-gray-700 hover:bg-white hover:text-black shadow-lg'}`}
                        onClick={(e) => { e.stopPropagation(); window.open('https://github.com/harysreza', '_blank'); }}
                    >
                        <FaGithub size={24} />
                    </div>
                    
                    {/* Circle CTA */}
                    <div className={`hidden md:flex items-center justify-center w-20 h-20 rounded-full border-2 transition-all duration-300 group-hover:scale-110 ${theme === 'retro' ? 'border-black bg-orange-400 text-black' : 'border-indigo-500/50 bg-indigo-500/10 text-white group-hover:bg-indigo-500 group-hover:border-indigo-500'}`}>
                         <BsArrowRight size={32} className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                    </div>
                </div>
          </Card>
        </div>
    </div>
  );
};

export default BentoGrid;
