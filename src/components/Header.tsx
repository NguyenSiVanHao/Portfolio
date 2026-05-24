'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Header.module.css';

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);

    const observer = new IntersectionObserver(handleIntersection, {
      rootMargin: '-40% 0px -50% 0px',
    });

    navItems.forEach(item => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div className={styles.headerWrapper}>
      <motion.header 
        className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={styles.nav}>
          <Link href="/" className={styles.logo}>
            VH<span className={styles.logoDot}></span>
          </Link>

          <nav className={styles.links}>
            {navItems.map((item) => (
              <div key={item.id} className={styles.linkWrapper}>
                <Link 
                  href={`#${item.id}`} 
                  className={`${styles.link} ${activeSection === item.id ? styles.activeLink : ''}`}
                >
                  {item.label}
                </Link>
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activePill"
                    className={styles.activeIndicator}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </div>
            ))}
          </nav>

          <Link href="#contact" className={styles.contactBtn}>
            Let's Talk
          </Link>
        </div>
      </motion.header>
    </div>
  );
}
