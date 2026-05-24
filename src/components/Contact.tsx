'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Terminal, MessageSquare } from 'lucide-react';
import styles from './Contact.module.css';



// Get your free access key at https://web3forms.com/
// Enter your email vh01062023@gmail.com → check inbox → paste key below
const WEB3FORMS_KEY = '599f0402-58e6-4cd7-bbcf-8db44ff13160'; // ← Paste your Web3Forms access key here

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;

    setSending(true);
    setError('');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `[Portfolio Contact] from ${name}`,
          from_name: name,
          email: email,

          message: message,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setSubmitted(true);
        setName('');
        setEmail('');
        setMessage('');

        setTimeout(() => {
          setSubmitted(false);
        }, 3000);
      } else {
        setError('Failed to send. Please try again.');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className={styles.contactSection}>
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className={styles.sectionLabel}>
            <MessageSquare size={12} /> Get in Touch
          </div>
          <div className={styles.divider}></div>
          <h2 className={styles.title}>Let's Work Together</h2>
          <p className={styles.subtitle}>
            Have a project in mind? Fill out the form and I'll get back to you promptly.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {/* Form */}
          <motion.div
            className={`glass-card ${styles.card}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.inputGroup}>
                <label htmlFor="contact-name" className={styles.label}>Name</label>
                <input
                  type="text"
                  id="contact-name"
                  className={styles.input}
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="contact-email" className={styles.label}>Email</label>
                <input
                  type="email"
                  id="contact-email"
                  className={styles.input}
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="contact-msg" className={styles.label}>Message</label>
                <textarea
                  id="contact-msg"
                  className={styles.textarea}
                  placeholder="Tell me about your project..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                ></textarea>
              </div>

              {error && <p className={styles.errorMsg}>{error}</p>}

              <button type="submit" className="magnetic-btn" style={{ width: '100%' }} disabled={sending}>
                {sending ? 'Sending...' : submitted ? 'Message Sent ✓' : 'Send Message'} <Send size={14} />
              </button>
            </form>
          </motion.div>

          {/* JSON Preview */}
          <motion.div
            className={styles.jsonPanel}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <div className={styles.jsonHeader}>
              <Terminal size={12} style={{ color: 'var(--accent-color)' }} />
              <span>request.json — live preview</span>
            </div>
            <div className={styles.jsonBody}>
              <div><span className={styles.jsonBrace}>{'{'}</span></div>
              <div className={styles.jsonLine}>
                <span className={styles.jsonKey}>&quot;from&quot;</span>
                <span className={styles.jsonBrace}>: </span>
                <span className={styles.jsonStr}>&quot;{name || '...'}&quot;</span>
                <span className={styles.jsonBrace}>,</span>
              </div>
              <div className={styles.jsonLine}>
                <span className={styles.jsonKey}>&quot;email&quot;</span>
                <span className={styles.jsonBrace}>: </span>
                <span className={styles.jsonStr}>&quot;{email || '...'}&quot;</span>
                <span className={styles.jsonBrace}>,</span>
              </div>
              <div className={styles.jsonLine}>
                <span className={styles.jsonKey}>&quot;message&quot;</span>
                <span className={styles.jsonBrace}>: </span>
                <span className={styles.jsonStr}>&quot;{message || '...'}&quot;</span>
                <span className={styles.jsonBrace}>,</span>
              </div>
              <div className={styles.jsonLine}>
                <span className={styles.jsonKey}>&quot;status&quot;</span>
                <span className={styles.jsonBrace}>: </span>
                <span className={styles.jsonBool}>{submitted ? 'true' : 'false'}</span>
              </div>
              <div><span className={styles.jsonBrace}>{'}'}</span></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
