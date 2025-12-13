import React, { useState } from 'react';
import Card from '../Card';
import { FaGithub, FaLinkedin, FaInstagram, FaTwitter, FaDribbble, FaBehance, FaPaperPlane } from 'react-icons/fa';
import { BsArrowRight } from 'react-icons/bs';
import { useTheme } from '../../context/ThemeContext';

const socialLinks = [
  {
    name: 'GitHub',
    type: 'Code',
    username: '@harysreza',
    url: 'https://github.com/harysreza',
    icon: <FaGithub size={24} />,
    color: 'bg-gray-800',
    hoverColor: 'hover:bg-gray-700'
  },
  {
    name: 'LinkedIn',
    type: 'Professional',
    username: 'Hariz Mohamad Reza',
    url: 'https://www.linkedin.com/in/harizreza',
    icon: <FaLinkedin size={24} />,
    color: 'bg-blue-700',
    hoverColor: 'hover:bg-blue-600'
  },
  {
    name: 'Instagram',
    type: 'Social',
    username: '@harizmohamadreza',
    url: 'https://instagram.com/harizmohamadreza',
    icon: <FaInstagram size={24} />,
    color: 'bg-pink-600',
    hoverColor: 'hover:bg-pink-500'
  }
];

const ContactView = () => {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSend = () => {
    const { name, email, subject, message } = formData;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailtoLink = `mailto:haris@agoratechnosolution.id?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
  };

  const textPrimary = theme === 'retro' ? 'text-gray-900' : 'text-white';
  const textSecondary = theme === 'retro' ? 'text-gray-600' : 'text-gray-400';
  const inputClass = theme === 'retro' 
    ? 'bg-white border-2 border-black text-black placeholder-gray-500 focus:ring-orange-500' 
    : 'bg-gray-900/50 border border-white/10 text-white placeholder-gray-500 focus:border-indigo-500 focus:ring-indigo-500 backdrop-blur-sm';
  
  const cardClass = theme === 'retro' ? 'retro-card' : 'bg-gray-900/40 backdrop-blur-md border border-white/10 shadow-xl';

  return (
    <div className="space-y-12">
      <div className="md:flex md:justify-between md:items-end mb-12">
        <div>
            <h1 className={`text-4xl md:text-5xl font-bold ${textPrimary} mb-4`}>Let's Connect</h1>
            <p className={`${textSecondary} max-w-xl`}>
                Have a project in mind or just want to say hi? Fill out the form below or reach out via social media.
            </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <Card className={`p-8 ${cardClass}`}>
            <h2 className={`text-2xl font-bold ${textPrimary} mb-6`}>Send a Message</h2>
            <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label htmlFor="name" className={`text-sm font-medium ${textSecondary}`}>Name</label>
                        <input 
                            type="text" 
                            id="name" 
                            value={formData.name}
                            onChange={handleChange}
                            className={`w-full rounded-lg px-4 py-3 focus:outline-none focus:ring-1 transition-colors ${inputClass}`}
                            placeholder="Your Name"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="email" className={`text-sm font-medium ${textSecondary}`}>Email</label>
                        <input 
                            type="email" 
                            id="email" 
                            value={formData.email}
                            onChange={handleChange}
                            className={`w-full rounded-lg px-4 py-3 focus:outline-none focus:ring-1 transition-colors ${inputClass}`}
                            placeholder="your@email.com"
                        />
                    </div>
                </div>
                <div className="space-y-2">
                    <label htmlFor="subject" className={`text-sm font-medium ${textSecondary}`}>Subject</label>
                    <input 
                        type="text" 
                        id="subject" 
                        value={formData.subject}
                        onChange={handleChange}
                        className={`w-full rounded-lg px-4 py-3 focus:outline-none focus:ring-1 transition-colors ${inputClass}`}
                        placeholder="Project Inquiry"
                    />
                </div>
                <div className="space-y-2">
                    <label htmlFor="message" className={`text-sm font-medium ${textSecondary}`}>Message</label>
                    <textarea 
                        id="message" 
                        rows="4" 
                        value={formData.message}
                        onChange={handleChange}
                        className={`w-full rounded-lg px-4 py-3 focus:outline-none focus:ring-1 transition-colors resize-none ${inputClass}`}
                        placeholder="Tell me about your project..."
                    ></textarea>
                </div>
                <button 
                    type="button" 
                    onClick={handleSend}
                    className={`w-full font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-colors ${theme === 'retro' ? 'retro-btn' : 'bg-indigo-600 hover:bg-indigo-700 text-white'}`}
                >
                    <FaPaperPlane /> Send Message
                </button>
            </form>
        </Card>

        {/* Social Media List */}
        <div className="space-y-6">
             <div className="mb-2">
                <h2 className={`text-2xl font-bold ${textPrimary} mb-2`}>Social Profiles</h2>
                <p className={`${textSecondary} text-sm`}>Follow my latest updates and contributions.</p>
             </div>
             <div className="grid grid-cols-1 gap-4">
                {socialLinks.map((link) => (
                    <Card 
                        key={link.name} 
                        className={`p-4 flex items-center gap-4 hover:translate-x-2 transition-transform duration-300 cursor-pointer group ${theme === 'retro' ? 'retro-card border-black border-2 bg-white' : 'border-gray-800 bg-gray-900/50 hover:bg-gray-900'}`}
                        onClick={() => window.open(link.url, '_blank')}
                    >
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg ${theme === 'retro' ? 'border-2 border-black text-black bg-orange-200' : `${link.color} ${link.hoverColor}`} transition-colors`}>
                            {link.icon}
                        </div>
                        <div className="flex-1">
                            <h3 className={`text-lg font-bold group-hover:text-indigo-400 transition-colors ${textPrimary}`}>{link.name}</h3>
                            <p className={`text-xs ${textSecondary}`}>{link.username}</p>
                        </div>
                        <BsArrowRight className={`${theme === 'retro' ? 'text-black' : 'text-gray-600 group-hover:text-white'} transition-colors`} />
                    </Card>
                ))}
             </div>

             <Card className={`p-6 mt-8 ${theme === 'retro' ? 'retro-card bg-orange-100' : 'bg-gradient-to-r from-gray-900 to-gray-800 border-gray-700'}`}>
                <h3 className={`text-lg font-bold ${textPrimary} mb-2`}>Based in Bandung, Indonesia</h3>
                <p className={`${textSecondary} text-sm`}>Available for remote work and global collaborations.</p>
             </Card>
        </div>
      </div>
    </div>
  );
};

export default ContactView;
