'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Terminal, Zap, MapPin, Wrench, Database } from 'lucide-react';
import styles from './Skills.module.css';

interface TerminalLine {
  cmd?: string;
  output: string;
}

const initialTerminalLines: TerminalLine[] = [
  { output: 'DevOS v2.0 — Interactive Shell Ready.' },
  { output: 'Run a command below to get started.' },
];

export default function Skills() {
  const [terminalLines, setTerminalLines] = useState<TerminalLine[]>(initialTerminalLines);

  const runCommand = (cmd: string) => {
    let output = '';
    switch (cmd) {
      case 'stack':
        output = '→ ReactJS · React Native · TypeScript · JavaScript · Tailwind CSS · Vite';
        break;
      case 'tools':
        output = '→ Git · GitHub · Figma · Jira · Zenkit · Postman · Swagger';
        break;
      case 'availability':
        output = '→ STATUS: Available for internship & full-time Frontend Developer positions.';
        break;
      default:
        output = `→ Unknown: "${cmd}". Try: stack, tools, availability`;
    }
    setTerminalLines(prev => [...prev, { cmd, output }]);
  };

  const cardAnim = (delay: number) => ({
    initial: { opacity: 0, y: 16 } as const,
    whileInView: { opacity: 1, y: 0 } as const,
    viewport: { once: true } as const,
    transition: { duration: 0.5, delay },
  });

  return (
    <section id="skills" className={styles.skillsSection}>
      <div className="container">
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className={styles.sectionLabel}>
            <Zap size={12} /> Technical Stack
          </div>
          <div className={styles.divider}></div>
          <h2 className={styles.title}>Skills & Expertise</h2>
          <p className={styles.subtitle}>
            The tools and technologies I use to bring ideas to life.
          </p>
        </motion.div>

        <div className={styles.bentoGrid}>
          {/* Card 1: Frontend Stack */}
          <motion.div className={`glass-card ${styles.card} ${styles.cardTech}`} {...cardAnim(0)}>
            <div className={styles.iconWrapper}>
              <Layers size={18} />
            </div>
            <h3 className={styles.cardTitle}>Frontend</h3>
            <p className={styles.cardDesc}>
              Building responsive SPAs and mobile apps with modern frameworks and typed codebases.
            </p>
            <div className={styles.techGrid}>
              {['ReactJS', 'React Native', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Design', 'Vite'].map(tech => (
                <div key={tech} className={styles.techItem}>{tech}</div>
              ))}
            </div>
          </motion.div>

          {/* Card 2: Interactive Terminal */}
          <motion.div className={`glass-card ${styles.card} ${styles.cardTerminal}`} {...cardAnim(0.08)}>
            <div className={styles.iconWrapper}>
              <Terminal size={18} />
            </div>
            <h3 className={styles.cardTitle}>Interactive Shell</h3>
            
            <div className={styles.terminalScreen}>
              {terminalLines.map((line, idx) => (
                <div key={idx} className={styles.terminalRow}>
                  {line.cmd && (
                    <div>
                      <span className={styles.terminalPrompt}>~ $ </span>
                      <span>{line.cmd}</span>
                    </div>
                  )}
                  <div className={styles.terminalOutput}>{line.output}</div>
                </div>
              ))}
            </div>

            <div className={styles.terminalButtons}>
              <button className={styles.terminalBtn} onClick={() => runCommand('stack')}>
                $ cat stack.json
              </button>
              <button className={styles.terminalBtn} onClick={() => runCommand('tools')}>
                $ list tools
              </button>
              <button className={styles.terminalBtn} onClick={() => runCommand('availability')}>
                $ check availability
              </button>
            </div>
          </motion.div>

          {/* Card 3: API & Tools */}
          <motion.div className={`glass-card ${styles.card} ${styles.cardStats}`} {...cardAnim(0.16)}>
            <div className={styles.iconWrapper}>
              <Wrench size={18} />
            </div>
            <h3 className={styles.cardTitle}>API & Tools</h3>
            <div className={styles.techGrid}>
              {['REST APIs', 'RTK Query', 'Axios', 'Postman', 'Swagger', 'Git', 'Figma', 'Jira'].map(tech => (
                <div key={tech} className={styles.techItem}>{tech}</div>
              ))}
            </div>
          </motion.div>

          {/* Card 4: Location */}
          <motion.div className={`glass-card ${styles.card} ${styles.cardLocation}`} {...cardAnim(0.2)}>
            <div className={styles.locationContent}>
              <div className={styles.locationInfo}>
                <div className={styles.locationIcon}>
                  <MapPin size={18} />
                </div>
                <div className={styles.locationText}>
                  <h3>Ho Chi Minh City, Vietnam</h3>
                  <p>Open to internship & full-time opportunities</p>
                </div>
              </div>
              <div className={styles.statusBadge}>
                <span className={styles.statusText}>Available</span>
                <div className={styles.pulse}></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
