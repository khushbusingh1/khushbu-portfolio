import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaCertificate } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

const Certifications = () => {
  const { certifications } = portfolioData;

  return (
    <section id="certifications" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-gray-400 text-lg">Professional certifications and achievements</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="card-gradient rounded-xl border border-purple-500/20 hover-glow transition-all duration-300 hover:scale-[1.02] overflow-hidden">
                {cert.image && (
                  <div 
                    className="h-48 bg-gradient-to-br from-purple-900/50 to-blue-900/50 cursor-pointer overflow-hidden"
                    onClick={() => cert.credential && window.open(cert.credential, '_blank')}
                  >
                    <img
                      src={cert.image}
                      alt={cert.name}
                      className="w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                )}
                
                <div className="p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <FaCertificate className="text-2xl text-cyan-400 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-1">{cert.name}</h3>
                      <p className="text-gray-400 text-sm">{cert.issuer}</p>
                      {cert.date && (
                        <p className="text-gray-500 text-xs mt-1">{cert.date}</p>
                      )}
                    </div>
                  </div>
                  
                  {cert.description && (
                    <p className="text-gray-400 text-sm mb-3">{cert.description}</p>
                  )}
                  
                  {cert.credential && (
                    <a
                      href={cert.credential}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      <span>View Certificate</span>
                      <FaExternalLinkAlt size={14} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
