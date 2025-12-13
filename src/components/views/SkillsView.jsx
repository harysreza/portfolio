import React from 'react';
import Card from '../Card';
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaFigma, FaDocker, FaAws } from 'react-icons/fa';
import { SiNextdotjs, SiTailwindcss, SiTypescript, SiMongodb, SiPostgresql, SiRedux, SiGraphql, SiVite, SiPostman, SiExpress, SiGooglegemini, SiClaude } from 'react-icons/si';
import { useTheme } from '../../context/ThemeContext';
import { VscVscode } from 'react-icons/vsc';

const skillCategories = [
  {
    title: "Frontend",
    description: "Building responsive, interactive, and performant user interfaces.",
    skills: [
      { name: "React", icon: <FaReact className="text-blue-400" /> },
      { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-600" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" /> },
      { name: "Redux", icon: <SiRedux className="text-purple-500" /> },
      { name: "Vite", icon: <SiVite className="text-yellow-400" /> },
      { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
      { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" /> }
    ]
  },
  {
    title: "Backend",
    description: "Creating robust server-side logic and database architectures.",
    skills: [
      { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
      { name: "Express", icon: <SiExpress /> },
      { name: "MongoDB", icon: <SiMongodb className="text-green-400" /> },
    ]
  },
  {
    title: "Tools",
    description: "Streamlining development workflows and deployment.",
    skills: [
      { name: "Git", icon: <FaGitAlt className="text-orange-600" /> },
      { name: "VS Code", icon: <VscVscode className="text-blue-600" /> },
      { name: "Postman", icon: <SiPostman className="text-orange-500" /> },
      { name: "Gemini", icon: <SiGooglegemini /> },
      { name: "Claude", icon: <SiClaude className='text-orange-600' /> }
    ]
  }
];

const SkillsView = () => {
  const { theme } = useTheme();
  
  const textPrimary = theme === 'retro' ? 'text-gray-900' : 'text-white';
  const textSecondary = theme === 'retro' ? 'text-gray-600' : 'text-gray-400';
  const cardClass = theme === 'retro' ? 'retro-card bg-[#eaddcf]' : 'bg-gray-900/40 backdrop-blur-md border border-white/10 hover:bg-white/5 shadow-xl';

  return (
    <div className="space-y-12">
      <div className="mb-12 text-center md:text-left">
        <h1 className={`text-4xl md:text-5xl font-bold ${textPrimary} mb-4`}>Technical Skills</h1>
        <p className={`${textSecondary} max-w-2xl`}>
            A comprehensive look at the technologies, languages, and tools I use to build digital products.
        </p>
      </div>

      <div className="space-y-12">
        {skillCategories.map((category, idx) => (
            <div key={idx}>
                <div className="mb-6">
                    <h2 className={`text-2xl font-bold ${textPrimary} mb-2`}>{category.title}</h2>
                    <p className={`${textSecondary} text-sm`}>{category.description}</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {category.skills.map((skill) => (
                        <Card key={skill.name} className={`p-4 flex flex-col items-center justify-center gap-3 transition-all hover:-translate-y-1 ${cardClass}`}>
                            <div className="text-3xl filter drop-shadow-lg">
                                {skill.icon}
                            </div>
                            <span className={`text-sm font-medium ${theme === 'retro' ? 'text-gray-800' : 'text-gray-300'}`}>{skill.name}</span>
                        </Card>
                    ))}
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsView;
