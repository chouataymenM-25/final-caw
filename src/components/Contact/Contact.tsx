import { motion } from 'framer-motion';
import styles from './Contact.module.css';

const Contact = () => {
  return (
    <section className={styles.section}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className={styles.heading}>Get in Touch</h2>
        <p className={styles.text}>
          I'm currently open to new opportunities and collaborations. 
          Whether you have a question or just want to say hi, feel free to reach out!
        </p>

        <a href="mailto:aymen@example.com" className={styles.emailLink}>
          aymen@example.com
        </a>

        <div className={styles.footer}>
          <p>© {new Date().getFullYear()} Aymen. All rights reserved.</p>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
