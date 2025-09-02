import { motion } from 'framer-motion';
import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { 
  FaPython, FaDatabase, FaChartBar, FaCloud, FaBrain, FaCode,
  FaLightbulb, FaUsers, FaClock, FaComments, FaPuzzlePiece, FaRocket,
  FaAws, FaChartLine, FaTable
} from 'react-icons/fa';
import { 
  SiTableau, SiPandas, SiNumpy,
  SiScikitlearn, SiTensorflow, SiMysql, SiGooglecloud
} from 'react-icons/si';
import { BiStats, BiBarChartAlt2 } from 'react-icons/bi';
import { BsGraphUp } from 'react-icons/bs';
import { AiOutlineBarChart } from 'react-icons/ai';

const Skills = () => {
  const { skills } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('all');

  // Icon mapping for technical skills
  const techIcons = {
    'Python': <FaPython />,
    'Power BI': <BiBarChartAlt2 />,
    'Tableau': <SiTableau />,
    'BigQuery': <SiGooglecloud />,
    'Excel': <FaTable />,
    'R': <FaChartLine />,
    'Grafana': <BsGraphUp />,
    // Additional fallback icons
    'SQL': <FaDatabase />,
    'Pandas': <SiPandas />,
    'NumPy': <SiNumpy />,
    'Scikit-learn': <SiScikitlearn />,
    'TensorFlow': <SiTensorflow />,
    'MySQL': <SiMysql />,
    'AWS': <FaAws />,
    'Statistics': <BiStats />,
    'Machine Learning': <FaBrain />,
    'Data Visualization': <FaChartBar />,
    'Cloud Computing': <FaCloud />,
  };

  // Icon mapping for soft skills
  const softIcons = {
    'Problem Solving': <FaPuzzlePiece />,
    'Team Collaboration': <FaUsers />,
    'Time Management': <FaClock />,
    'Communication': <FaComments />,
    'Critical Thinking': <FaLightbulb />,
    'Leadership': <FaRocket />,
  };

  // Categorized skills for the new layout - skills can belong to multiple categories
  const skillCategories = {
    'Data Analysis': ['Python', 'Excel', 'R', 'BigQuery'],
    'Visualization': ['Power BI', 'Tableau', 'Grafana', 'Python', 'R'],
    'Cloud & Database': ['BigQuery', 'Python'],
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <section id="skills" className="py-20 px-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Skills & Expertise</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Transforming data into actionable insights with modern tools and technologies
          </p>
        </motion.div>

        {/* Interactive Skill Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                activeCategory === 'all'
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              All Skills
            </button>
            {Object.keys(skillCategories).map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Skills Grid with Icons and Hover Effects */}
          <motion.div
            key={activeCategory} // Add key to force re-render when category changes
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {skills.technical.filter((skill) => {
              // Filter skills based on active category
              if (activeCategory === 'all') return true;
              return skillCategories[activeCategory]?.includes(skill.name);
            }).map((skill, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
                  className="relative group"
                >
                  <div className="card-gradient p-6 rounded-2xl border border-purple-500/20 hover:border-cyan-400/40 transition-all duration-300 h-full">
                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-600/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
                    
                    <div className="relative z-10">
                      {/* Icon */}
                      <div className="text-4xl mb-4 text-cyan-400 group-hover:text-purple-400 transition-colors">
                        {techIcons[skill.name] || <FaCode />}
                      </div>
                      
                      {/* Skill name */}
                      <h4 className="font-semibold text-lg mb-2">{skill.name}</h4>
                      
                      {/* Circular progress indicator */}
                      <div className="relative w-20 h-20 mx-auto">
                        <svg className="w-20 h-20 transform -rotate-90">
                          <circle
                            cx="40"
                            cy="40"
                            r="36"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                            className="text-gray-700"
                          />
                          <motion.circle
                            cx="40"
                            cy="40"
                            r="36"
                            stroke="url(#gradient)"
                            strokeWidth="4"
                            fill="none"
                            strokeDasharray={`${2 * Math.PI * 36}`}
                            initial={{ strokeDashoffset: 2 * Math.PI * 36 }}
                            whileInView={{ 
                              strokeDashoffset: 2 * Math.PI * 36 * (1 - skill.level / 100)
                            }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, delay: index * 0.1 }}
                          />
                          <defs>
                            <linearGradient id="gradient">
                              <stop offset="0%" stopColor="#06b6d4" />
                              <stop offset="100%" stopColor="#9333ea" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-xl font-bold text-cyan-400">{skill.level}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Analytical Skills - Hexagon Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-semibold mb-8 text-center text-purple-400">
            Analytical Capabilities
          </h3>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {skills.analytical.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="relative group"
              >
                <div className="px-6 py-3 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-2xl hover:border-purple-400 transition-all cursor-default backdrop-blur-sm">
                  <span className="relative z-10 font-medium">{skill}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600/30 to-pink-600/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Soft Skills - Interactive Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-semibold mb-8 text-center text-green-400">
            Professional Strengths
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {skills.soft.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 10, scale: 1.02 }}
                className="group relative"
              >
                <div className="flex items-center gap-4 p-5 card-gradient rounded-xl border border-green-500/20 hover:border-green-400/40 transition-all backdrop-blur-sm">
                  <div className="text-2xl text-green-400 group-hover:scale-110 transition-transform">
                    {softIcons[skill] || <FaLightbulb />}
                  </div>
                  <span className="font-medium text-lg">{skill}</span>
                  <div className="absolute right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { label: 'Technical Skills', value: skills.technical.length, icon: <FaCode /> },
            { label: 'Analytics Tools', value: '10+', icon: <FaChartBar /> },
            { label: 'Years Experience', value: '2+', icon: <FaClock /> },
            { label: 'Projects Completed', value: '15+', icon: <FaRocket /> },
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 card-gradient rounded-xl border border-purple-500/20"
            >
              <div className="text-3xl mb-2 text-cyan-400">{stat.icon}</div>
              <div className="text-3xl font-bold gradient-text mb-2">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;