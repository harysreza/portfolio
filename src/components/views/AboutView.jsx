import React from 'react';
import Card from '../Card';
import { FaUser, FaHeart, FaCode, FaBriefcase, FaGraduationCap, FaCertificate } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';
import profileImg from '../../assets/profile.jpg';

const AboutView = () => {
  const { theme } = useTheme();

  const textPrimary = theme === 'retro' ? 'text-gray-900' : 'text-white';
  const textSecondary = theme === 'retro' ? 'text-gray-600' : 'text-gray-400';
  const cardClass = theme === 'retro' ? 'retro-card bg-[#eaddcf]' : 'bg-gray-900/40 backdrop-blur-md border border-white/10 shadow-xl';

  return (
    <div className="space-y-8">
      <div className="mb-12 flex flex-col md:flex-row items-center gap-8">
        <div className={`w-fit h-fit p-2 shrink-0 rounded-[40px] shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 ${theme === 'retro' ? 'bg-white border-4 border-black grayscale hover:grayscale-0' : 'bg-gradient-to-br from-indigo-500/10 to-purple-900/10 border-4 border-white/10'}`}>
             <img src={profileImg} alt="Profile" className={`w-64 h-auto rounded-[32px] object-cover object-top-left ${theme === 'retro' ? '' : 'mix-blend-overlay opacity-90'}`} />
        </div>
        <div>
            <span className={`${theme === 'retro' ? 'text-orange-600' : 'text-indigo-400'} font-medium tracking-wider uppercase text-sm mb-2 block`}>Who I Am</span>
            <h1 className={`text-4xl md:text-6xl font-bold ${textPrimary} mb-6`}>Hariz Mohamad Reza.</h1>
            <div className="space-y-4 mb-6 text-lg max-w-2xl leading-relaxed">
                <p className={textSecondary}>
                    I am a Software Engineer focused on Frontend Development based in Bandung, passionate about blending code with design to create engaging experiences.
                </p>
                <p className={textSecondary}>
                    Off the clock, I’m a PC building enthusiast who loves exploring hardware. I also maintain an active lifestyle through football, gym sessions, and playing badminton or table tennis.
                </p>
                <p className={textSecondary}>
                    Looking ahead, I am currently embarking on a dedicated journey to learn the Arabic language, with the hope of broadening my horizons and deepening my cultural understanding.
                </p>
            </div>

            {/* Quote Section */}
            <div className={`relative p-6 rounded-xl border-l-4 ${theme === 'retro' ? 'bg-orange-50 border-orange-600 text-gray-800' : 'bg-indigo-500/10 border-indigo-500 text-gray-300'}`}>
                <div className="flex flex-col gap-2">
                    <p className={`font-serif italic opacity-80 ${theme === 'retro' ? 'text-gray-700' : 'text-gray-400'}`}>
                        "Tholabul 'ilmi faridhotun 'ala kulli muslim"
                    </p>
                    <p className={`font-medium text-lg ${theme === 'retro' ? 'text-gray-900' : 'text-white'}`}>
                        “Menuntut ilmu itu wajib bagi setiap muslim.”
                    </p>
                    <p className={`text-sm ${textSecondary} mt-1`}>— HR. Muslim</p>
                </div>
            </div>
        </div>
      </div>

       {/* Credentials Section */}
       <div className={`space-y-12 pt-8 border-t ${theme === 'retro' ? 'border-black' : 'border-gray-800'}`}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Experience Section - Spans Full Width */}
                <Card className={`p-8 lg:col-span-2 ${cardClass}`}>
                    <div className="flex items-center gap-4 mb-8">
                        <div className={`p-3 rounded-xl ${theme === 'retro' ? 'bg-orange-200 text-black border-2 border-black' : 'bg-indigo-500/10 text-indigo-500'}`}>
                            <FaBriefcase size={24} />
                        </div>
                        <h2 className={`text-2xl font-bold ${textPrimary}`}>Experience</h2>
                    </div>
                    <div className="space-y-6">
                        <div className={`p-6 rounded-2xl ${theme === 'retro' ? 'bg-orange-50 border-2 border-black' : 'bg-white/5 border border-white/10'}`}>
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                                <div>
                                    <h3 className={`text-xl font-bold ${textPrimary} mb-1`}>Lead Frontend Developer</h3>
                                    <p className={`${theme === 'retro' ? 'text-orange-700' : 'text-indigo-400'} font-medium`}>Agora Technosolution</p>
                                </div>
                                <span className={`shrink-0 px-3 py-1 rounded-full text-xs font-mono border ${theme === 'retro' ? 'bg-white border-black text-black' : 'bg-indigo-500/20 border-indigo-500/30 text-indigo-300'}`}>
                                    2025 - Present
                                </span>
                            </div>
                            <p className={`${textSecondary} leading-relaxed`}>
                                Orchestrating the frontend architecture and leading a team of developers. Responsible for code quality standards, performance optimization, and implementing scalable design patterns across multiple projects. 
                            </p>
                        </div>

                        <div className={`p-6 rounded-2xl ${theme === 'retro' ? 'bg-orange-50 border-2 border-black' : 'bg-white/5 border border-white/10'}`}>
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                                <div>
                                    <h3 className={`text-xl font-bold ${textPrimary} mb-1`}>Frontend Developer</h3>
                                    <p className={`${theme === 'retro' ? 'text-orange-700' : 'text-indigo-400'} font-medium`}>Agora Technosolution</p>
                                </div>
                                <span className={`shrink-0 px-3 py-1 rounded-full text-xs font-mono border ${theme === 'retro' ? 'bg-white border-black text-black' : 'bg-indigo-500/20 border-indigo-500/30 text-indigo-300'}`}>
                                    2024 - 2025
                                </span>
                            </div>
                            <p className={`${textSecondary} leading-relaxed`}>
                                Developed responsive web applications using React ecosystem. Collaborated with UI/UX designers to translate high-fidelity mockups into pixel-perfect implementations.
                            </p>
                        </div>

                        <div className={`p-6 rounded-2xl ${theme === 'retro' ? 'bg-orange-50 border-2 border-black' : 'bg-white/5 border border-white/10'}`}>
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                                <div>
                                    <h3 className={`text-xl font-bold ${textPrimary} mb-1`}>Frontend Developer</h3>
                                    <p className={`${theme === 'retro' ? 'text-orange-700' : 'text-indigo-400'} font-medium`}>Alpha Beta Engineering</p>
                                </div>
                                <span className={`shrink-0 px-3 py-1 rounded-full text-xs font-mono border ${theme === 'retro' ? 'bg-white border-black text-black' : 'bg-indigo-500/20 border-indigo-500/30 text-indigo-300'}`}>
                                    2022 - 2024
                                </span>
                            </div>
                            <p className={`${textSecondary} leading-relaxed`}>
                                Started carrier as a frontend developer, working on various client projects (React). Gained solid foundation in modern web development practices.
                            </p>
                        </div>
                    </div>
                </Card>

                {/* Education Section */}
                <Card className={`p-8 ${cardClass}`}>
                    <div className="flex items-center gap-4 mb-8">
                        <div className={`p-3 rounded-xl ${theme === 'retro' ? 'bg-orange-200 text-black border-2 border-black' : 'bg-purple-500/10 text-purple-500'}`}>
                            <FaGraduationCap size={24} />
                        </div>
                        <h2 className={`text-2xl font-bold ${textPrimary}`}>Education</h2>
                    </div>
                    <div className="space-y-6">
                        <div>
                            <span className={`text-sm font-mono mb-1 block ${textSecondary}`}>2016 - 2020</span>
                            <h3 className={`text-lg font-bold ${textPrimary}`}>Bachelor of Telecommunication Engineering</h3>
                            <p className={`${textSecondary} text-sm`}>Telkom University</p>
                        </div>
                        <div>
                            <span className={`text-sm font-mono mb-1 block ${textSecondary}`}>2013 - 2016</span>
                            <h3 className={`text-lg font-bold ${textPrimary}`}>SMA Muhammadiyah 1 Surakarta</h3>
                            <p className={`${textSecondary} text-sm`}>Jawa Tengah</p>
                        </div>
                        <div>
                            <span className={`text-sm font-mono mb-1 block ${textSecondary}`}>2010 - 2013</span>
                            <h3 className={`text-lg font-bold ${textPrimary}`}>SMP Al Fityan School Gowa</h3>
                            <p className={`${textSecondary} text-sm`}>Sulawesi Selatan</p>
                        </div>
                    </div>
                </Card>

                {/* Certifications Section */}
                <Card className={`p-8 ${cardClass}`}>
                    <div className="flex items-center gap-4 mb-8">
                        <div className={`p-3 rounded-xl ${theme === 'retro' ? 'bg-orange-200 text-black border-2 border-black' : 'bg-green-500/10 text-green-500'}`}>
                            <FaCertificate size={24} />
                        </div>
                        <h2 className={`text-2xl font-bold ${textPrimary}`}>Certifications</h2>
                    </div>
                    <div className="space-y-4">
                        <div className={`flex items-center justify-between p-3 rounded-lg ${theme === 'retro' ? 'bg-white border text-black border-black' : 'bg-gray-800/50'}`}>
                            <div>
                                <span className={`${theme === 'retro' ? 'text-black' : 'text-white'} font-medium block`}>The Complete JavaScript Course 2022: From Zero to Expert!</span>
                                <span className={`text-xs ${textSecondary}`}>Udemy Course</span>
                            </div>
                            <span className={`text-xs ${textSecondary}`}>2022</span>
                        </div>
                        <div className={`flex items-center justify-between p-3 rounded-lg ${theme === 'retro' ? 'bg-white border text-black border-black' : 'bg-gray-800/50'}`}>
                            <div>
                                <span className={`${theme === 'retro' ? 'text-black' : 'text-white'} font-medium block`}>Belajar Dasar Pemrograman JavaScript</span>
                                <span className={`text-xs ${textSecondary}`}>Dicoding Indonesia</span>
                            </div>
                            <span className={`text-xs ${textSecondary}`}>2022</span>
                        </div>
                        <div className={`flex items-center justify-between p-3 rounded-lg ${theme === 'retro' ? 'bg-white border text-black border-black' : 'bg-gray-800/50'}`}>
                            <div>
                                <span className={`${theme === 'retro' ? 'text-black' : 'text-white'} font-medium block`}>MERN Stack Web Development</span>
                                <span className={`text-xs ${textSecondary}`}>BuildWithAngga</span>
                            </div>
                            <span className={`text-xs ${textSecondary}`}>2021</span>
                        </div>
                        <div className={`flex items-center justify-between p-3 rounded-lg ${theme === 'retro' ? 'bg-white border text-black border-black' : 'bg-gray-800/50'}`}>
                            <div>
                                <span className={`${theme === 'retro' ? 'text-black' : 'text-white'} font-medium block`}>Belajar Dasar Pemrograman Web</span>
                                <span className={`text-xs ${textSecondary}`}>Dicoding Indonesia</span>
                            </div>
                            <span className={`text-xs ${textSecondary}`}>2021</span>
                        </div>
                    </div>
                </Card>
            </div>
       </div>
    </div>
  );
};

export default AboutView;
