import { motion } from 'framer-motion';
import { FaGraduationCap, FaExternalLinkAlt, FaAward } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

const Education = () => {
  const { education, certifications } = portfolioData;

  return (
    <section id="education" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Education & Certifications</span>
          </h2>
          <p className="text-gray-400 text-lg">Academic background and professional credentials</p>
        </motion.div>

        {/* Education */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 text-cyan-400 flex items-center gap-3">
            <FaGraduationCap />
            Education
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -5 }}
                className="card-gradient p-6 rounded-xl border border-purple-500/20 hover-glow"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">{edu.degree}</h4>
                    <a
                      href={edu.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg text-cyan-400 hover:text-cyan-300 flex items-center gap-2 transition-colors"
                    >
                      {edu.institution}
                      <FaExternalLinkAlt size={14} />
                    </a>
                  </div>
                  <div className="px-3 py-1 bg-gradient-to-r from-green-600/30 to-emerald-600/30 rounded-full">
                    <span className="text-sm font-semibold">GPA: {edu.gpa}</span>
                  </div>
                </div>

                <div className="text-sm text-gray-400 mb-4">
                  <p>{edu.location}</p>
                  <p>{edu.startDate} - {edu.endDate}</p>
                </div>

                {edu.coursework && (
                  <div>
                    <p className="text-sm font-semibold text-purple-400 mb-2">Key Coursework:</p>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course, courseIndex) => (
                        <span
                          key={courseIndex}
                          className="px-2 py-1 text-xs bg-slate-800/50 rounded-md border border-slate-700"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-2xl font-semibold mb-8 text-purple-400 flex items-center gap-3">
            <FaAward />
            Certifications
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="card-gradient rounded-xl overflow-hidden border border-purple-500/20 hover-glow"
              >
                {cert.image && (
                  <div className="h-48 overflow-hidden bg-gradient-to-br from-purple-900/50 to-blue-900/50">
                    <img
                      src={cert.image}
                      alt={cert.name}
                      className="w-full h-full object-cover opacity-80 hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>
                )}
                
                <div className="p-6">
                  <h4 className="text-lg font-bold text-white mb-2">{cert.name}</h4>
                  <p className="text-cyan-400 mb-1">{cert.issuer}</p>
                  {cert.date && <p className="text-sm text-gray-400 mb-3">{cert.date}</p>}
                  {cert.description && <p className="text-sm text-gray-300 mb-3">{cert.description}</p>}
                  
                  {cert.credential && (
                    <a
                      href={cert.credential}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg hover:from-purple-500 hover:to-pink-500 transition-all text-sm"
                    >
                      View Certificate
                      <FaExternalLinkAlt size={12} />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;

