'use client';

import { useState, useEffect } from 'react';
import { motion, Variants } from 'framer-motion';
import { ArrowRight, Code2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import Link from 'next/link';
import styles from './Hero.module.css';

// Structured code lines with tokens for real syntax highlighting
interface Token {
  text: string;
  type: 'kw' | 'str' | 'fn' | 'var' | 'num' | 'cmt' | 'sym' | 'prop' | 'plain';
}

const codeLines: Token[][] = [
  [{ text: '// vanHao.config.ts', type: 'cmt' }],
  [],
  [{ text: 'const', type: 'kw' }, { text: ' developer', type: 'var' }, { text: ' = {', type: 'plain' }],
  [{ text: '  name', type: 'prop' }, { text: ': ', type: 'plain' }, { text: '"Nguyen Si Van Hao"', type: 'str' }, { text: ',', type: 'plain' }],
  [{ text: '  role', type: 'prop' }, { text: ': ', type: 'plain' }, { text: '"Frontend Developer"', type: 'str' }, { text: ',', type: 'plain' }],
  [{ text: '  stack', type: 'prop' }, { text: ': [', type: 'plain' }],
  [{ text: '    ', type: 'plain' }, { text: '"ReactJS"', type: 'str' }, { text: ', ', type: 'plain' }, { text: '"React Native"', type: 'str' }, { text: ',', type: 'plain' }],
  [{ text: '    ', type: 'plain' }, { text: '"TypeScript"', type: 'str' }, { text: ', ', type: 'plain' }, { text: '"Tailwind CSS"', type: 'str' }],
  [{ text: '  ],', type: 'plain' }],
  [{ text: '  school', type: 'prop' }, { text: ': ', type: 'plain' }, { text: '"FPT University"', type: 'str' }, { text: ',', type: 'plain' }],
  [{ text: '  location', type: 'prop' }, { text: ': ', type: 'plain' }, { text: '"Ho Chi Minh City"', type: 'str' }, { text: ',', type: 'plain' }],
  [{ text: '  available', type: 'prop' }, { text: ': ', type: 'plain' }, { text: 'true', type: 'num' }],
  [{ text: '};', type: 'plain' }],
  [],
  [{ text: 'export default', type: 'kw' }, { text: ' developer;', type: 'var' }],
];

export default function Hero() {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleLines(prev => {
        if (prev >= codeLines.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 120);
    return () => clearInterval(interval);
  }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.15 }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 16, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const renderToken = (token: Token, key: number) => {
    if (token.type === 'plain') return <span key={key}>{token.text}</span>;
    return <span key={key} className={styles[token.type]}>{token.text}</span>;
  };

  return (
    <section id="about" className={styles.hero}>
      <div className="container">
        <div className={styles.grid}>
          <motion.div 
            className={styles.content}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className={styles.badge}>
              <Code2 size={13} />
              <span>Open to Work</span>
            </motion.div>
            
            <motion.h1 variants={itemVariants} className={styles.title}>
              Hi, I'm{' '}
              <span className="text-gradient">Van Hao</span>
              <br />
              Frontend Developer
            </motion.h1>
            
            <motion.p variants={itemVariants} className={styles.description}>
              Frontend Developer passionate about building responsive and user-friendly web applications using ReactJS, React Native, and modern frontend technologies.
            </motion.p>
            
            <motion.div variants={itemVariants} className={styles.actions}>
              <Link href="#projects" className="magnetic-btn">
                View Projects <ArrowRight size={16} />
              </Link>
              <a 
                href="https://github.com/NguyenSiVanHao" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.secondaryBtn}
              >
                <FaGithub size={16} /> GitHub
              </a>
            </motion.div>
          </motion.div>

          <motion.div 
            className={`glass-card ${styles.ideCard}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          >
            <div className={styles.ideHeader}>
              <div className={styles.ideButtons}>
                <div className={`${styles.ideDot} ${styles.ideDotClose}`}></div>
                <div className={`${styles.ideDot} ${styles.ideDotMinimize}`}></div>
                <div className={`${styles.ideDot} ${styles.ideDotMaximize}`}></div>
              </div>
              <div className={styles.ideTitle}>vanHao.config.ts</div>
              <div style={{ width: '40px' }}></div>
            </div>
            <div className={styles.ideBody}>
              {codeLines.slice(0, visibleLines).map((line, lineIdx) => (
                <div key={lineIdx} className={styles.codeLine}>
                  <span className={styles.lineNum}>{lineIdx + 1}</span>
                  {line.map((token, tokenIdx) => renderToken(token, tokenIdx))}
                </div>
              ))}
              {visibleLines < codeLines.length && (
                <div className={styles.codeLine}>
                  <span className={styles.lineNum}>{visibleLines + 1}</span>
                  <span className={styles.cursor}></span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
