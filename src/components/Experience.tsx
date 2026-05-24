'use client';

import { motion } from 'framer-motion';
import { Building2, GraduationCap, Award, Calendar } from 'lucide-react';
import styles from './Experience.module.css';

const workExperience = [
  {
    company: 'FPT Software',
    position: 'Frontend Developer Intern',
    type: 'Internship',
    project: 'Online Application & Document Processing System',
    period: 'Jan 2025 — Apr 2025',
    description: 'Worked as a frontend developer intern on an online application and document processing system.',
  },
];

const education = {
  school: 'FPT University HCMC Campus',
  gpa: '3.0 / 4.0',
  graduation: 'May 2026',
  certificates: [
    'Short Course Unit Test',
    'Intensive English Language Programme',
    'Honorable Student of Semester',
  ],
};

export default function Experience() {
  return (
    <section id="experience" className={styles.experienceSection}>
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className={styles.sectionLabel}>
            <Building2 size={12} /> Experience & Education
          </div>
          <div className={styles.divider}></div>
          <h2 className={styles.title}>My Journey</h2>
          <p className={styles.subtitle}>
            Professional experience, education, and certifications.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {/* Work Experience */}
          <motion.div
            className={`glass-card ${styles.card}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className={styles.cardHeader}>
              <div className={styles.iconWrapper}>
                <Building2 size={18} />
              </div>
              <h3 className={styles.cardTitle}>Work Experience</h3>
            </div>

            {workExperience.map((exp, idx) => (
              <div key={idx} className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineContent}>
                  <div className={styles.itemHeader}>
                    <h4 className={styles.itemTitle}>{exp.position}</h4>
                    <span className={styles.badge}>{exp.type}</span>
                  </div>
                  <div className={styles.itemCompany}>{exp.company}</div>
                  <div className={styles.itemMeta}>
                    <Calendar size={12} />
                    <span>{exp.period}</span>
                  </div>
                  <p className={styles.itemDesc}>{exp.description}</p>
                  <div className={styles.projectTag}>
                    Project: {exp.project}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Education */}
          <motion.div
            className={`glass-card ${styles.card}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <div className={styles.cardHeader}>
              <div className={styles.iconWrapper}>
                <GraduationCap size={18} />
              </div>
              <h3 className={styles.cardTitle}>Education</h3>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineDot}></div>
              <div className={styles.timelineContent}>
                <h4 className={styles.itemTitle}>{education.school}</h4>
                <div className={styles.itemMeta}>
                  <Calendar size={12} />
                  <span>Expected Graduation: {education.graduation}</span>
                </div>
                <div className={styles.gpaBox}>
                  <span className={styles.gpaLabel}>GPA</span>
                  <span className={styles.gpaValue}>{education.gpa}</span>
                </div>
              </div>
            </div>

            {/* Certificates */}
            <div className={styles.certSection}>
              <div className={styles.certHeader}>
                <Award size={14} />
                <span>Certificates & Awards</span>
              </div>
              <div className={styles.certList}>
                {education.certificates.map((cert, idx) => (
                  <div key={idx} className={styles.certItem}>
                    <div className={styles.certDot}></div>
                    {cert}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
