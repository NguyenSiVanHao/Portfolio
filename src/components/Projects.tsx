'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Play, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import Image from 'next/image';
import styles from './Projects.module.css';

const projects = [
  {
    title: 'SmartRecruit',
    type: 'Capstone Project',
    date: 'Jan 2026',
    description: 'AI-powered recruitment platform supporting job application and recruitment management. Features intelligent CV analysis, candidate matching, and role-based management to improve recruitment efficiency.',
    tags: ['ReactJS', 'JavaScript', 'Tailwind CSS', 'RTK Query'],
    githubUrl: 'https://github.com/NguyenSiVanHao/sma-employer',
    image: '/projects/smartrecruit.png',
    videoUrl: '/smartrecruit.mp4',
  },
  {
    title: 'MyMatch',
    type: 'Academic Project',
    date: 'Sep 2025',
    description: 'A platform enabling students to review and evaluate lecturers, exchange class information, and connect with other students through community interaction and chat features.',
    tags: ['ReactJS', 'TypeScript'],
    githubUrl: 'https://github.com/NguyenSiVanHao/MyMatch-Frontend',
    image: '/projects/mymatch.png',
  },
  {
    title: 'Electric Car Rental',
    type: 'Academic Project',
    date: 'Sep 2025',
    description: 'Vehicle rental platform allowing users to search, book, and manage car rental services through a structured rental workflow with seamless user experience.',
    tags: ['React Native', 'JavaScript'],
    githubUrl: 'https://github.com/NguyenSiVanHao/WDP301_FE_MOBILE',
    image: '/projects/electric-car-rental.jpg',
  },
  {
    title: 'Metro',
    type: 'Academic Project',
    date: 'May 2025',
    description: 'Metro transportation app that allows users to purchase tickets, track metro routes, and view station information for convenient public transportation experiences.',
    tags: ['React Native', 'JavaScript'],
    githubUrl: 'https://github.com/NguyenSiVanHao/Metro-Mobile',
    image: '/projects/metro.png',
  },
];

export default function Projects() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <section id="projects" className={styles.projectsSection}>
      <div className="container">
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className={styles.sectionLabel}>
            <Briefcase size={12} /> Selected Work
          </div>
          <div className={styles.divider}></div>
          <h2 className={styles.title}>Featured Projects</h2>
          <p className={styles.subtitle}>
            Academic and capstone projects showcasing frontend development and system design.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className={`glass-card ${styles.card}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              {/* Visual Banner with Real Image */}
              <div className={styles.cardVisual}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={styles.cardImage}
                />
                <div className={styles.cardVisualOverlay}></div>
                
                {project.videoUrl && (
                  <button 
                    onClick={() => setActiveVideo(project.videoUrl)}
                    className={styles.playOverlayBtn}
                    aria-label="Play Demo Video"
                  >
                    <div className={styles.playCircle}>
                      <Play size={20} fill="var(--accent-color)" color="var(--accent-color)" />
                    </div>
                  </button>
                )}

                <div className={styles.hudHeader}>
                  <div className={styles.hudIndicator}>
                    <div className={styles.hudDot}></div>
                    <span>{project.type}</span>
                  </div>
                  <div>{project.date}</div>
                </div>
              </div>

              <div className={styles.cardContent}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDesc}>{project.description}</p>
                
                <div className={styles.techBox}>
                  {project.tags.map(tag => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                  ))}
                </div>
                <div className={styles.links}>
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.linkBtn}>
                    <FaGithub size={13} /> Source Code
                  </a>
                  
                  {project.videoUrl && (
                    <button 
                      onClick={() => setActiveVideo(project.videoUrl)} 
                      className={styles.videoBtn}
                    >
                      <Play size={12} fill="currentColor" /> Watch Demo
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Premium Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div 
            className={styles.modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
          >
            <motion.div 
              className={styles.modalContent}
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal HUD Header */}
              <div className={styles.modalHeader}>
                <div className={styles.hudIndicator}>
                  <div className={styles.hudDot}></div>
                  <span>DEMO_SYSTEM_STREAM.EXE</span>
                </div>
                <button 
                  className={styles.closeBtn} 
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close Video"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Video Player wrapper */}
              <div className={styles.videoWrapper}>
                <video 
                  src={activeVideo} 
                  controls 
                  autoPlay 
                  className={styles.videoPlayer}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
