import { FaGithub, FaEnvelope, FaPhone, FaFacebook } from 'react-icons/fa';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.content}`}>
        <div className={styles.left}>
          <p className={styles.copy}>
            &copy; {year} Nguyen Si Van Hao
          </p>
          <p className={styles.tech}>
            ReactJS &middot; React Native &middot; TypeScript
          </p>
        </div>

        <div className={styles.links}>
          <a href="https://github.com/NguyenSiVanHao" target="_blank" rel="noopener noreferrer" className={styles.link} aria-label="GitHub">
            <FaGithub size={16} />
          </a>
          <a href="https://www.facebook.com/hao.van.1466/" className={styles.link} aria-label="Facebook">
            <FaFacebook size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
