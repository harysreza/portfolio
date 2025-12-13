import React from 'react';
import { motion } from 'framer-motion';
import Card from '../Card';
import { BsArrowRight } from 'react-icons/bs';
import { useTheme } from '../../context/ThemeContext';

const projects = [
  {
    id: 1,
    title: "Radio Coverage Communication System",
    category: "React • TypeScript • GIS • Data Visualization",
    tasks: [
        "Implemented interactive map visualizations using Cesium for terrain and coverage analysis.",
        "Developed complex form validations and state management for simulation parameters.",
        "Optimized rendering of large coverage datasets to ensure smooth performance.",
        "Integrated REST APIs for authenticating users and managing simulation jobs.",
        "Wrapped the web application into a desktop application using Electron JS."
    ]
  },
  {
    id: 2,
    title: "Asset Management Platform",
    category: "Enterprise • React • Management",
    tasks: [
        "Built a modular dashboard for real-time asset tracking and inventory management.",
        "Implemented Role-Based Access Control (RBAC) to manage permissions for different user tiers.",
        "Designed high-performance data tables with advanced filtering, sorting, and export capabilities.",
    ]
  },
  {
    id: 3,
    title: "Fleet Management Platform",
    category: "IoT • Real-time • Telemetry",
    tasks: [
        "Integrated WebSocket connections to handle high-frequency real-time vehicle position updates.",
        "Visualized telemetry data (speed, fuel, status) using interactive and responsive charts.",
        "Developed a 'Playback' feature allowing operators to replay historical route data on the map.",
        "Developed a seamless live camera streaming feature with customizable grid layouts."
    ]
  }
];

const ProjectsView = () => {
  const { theme } = useTheme();
  
  const textPrimary = theme === 'retro' ? 'text-gray-900' : 'text-white';
  const textSecondary = theme === 'retro' ? 'text-gray-600' : 'text-gray-400';
  const cardClass = theme === 'retro' ? 'retro-card border-2 border-black bg-[#eaddcf]' : 'bg-gray-900/40 backdrop-blur-md border border-white/10 hover:border-white/20 shadow-xl';

  return (
    <div className="space-y-8">
      <div className="mb-8">
        <h1 className={`text-4xl md:text-5xl font-bold ${textPrimary} mb-4`}>Selected Works</h1>
        <p className={`${textSecondary} max-w-2xl`}>
          A detailed breakdown of my key projects and technical contributions.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className={`p-8 w-full group transition-colors ${cardClass}`}>
                <div className="flex flex-col md:flex-row gap-6 md:items-start justify-between">
                    <div className="flex-1">
                        <div className="mb-2">
                           <span className={`text-xs font-bold uppercase tracking-wider ${theme === 'retro' ? 'text-orange-600' : 'text-indigo-400'}`}>{project.category}</span>
                        </div>
                        <h3 className={`text-2xl md:text-3xl font-bold mb-4 ${textPrimary}`}>{project.title}</h3>
                        
                        <div className="space-y-2">
                            <ul className={`list-disc pl-5 space-y-2 ${textSecondary}`}>
                                {project.tasks.map((task, i) => (
                                    <li key={i} className="leading-relaxed">
                                        {task}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsView;
