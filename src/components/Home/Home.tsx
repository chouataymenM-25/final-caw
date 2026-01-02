import { motion } from 'framer-motion';
import styles from './Home.module.css';

const Home = () => {
  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.section 
      className={styles.section}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className={styles.profileImageContainer}>
        {/* Placeholder for actual image */}
        <span className={styles.profilePlaceholder}>A</span>
      </div>
      
      <h1 className={styles.title}>Aymen</h1>
      <h2 className={styles.subtitle}>Web Developer</h2>
      
      <p className={styles.bio}>
        I am Aymen, a web developer interested in building practical and user-friendly web applications. 
        I enjoy working with modern JavaScript frameworks, learning new technologies, and continuously 
        improving my development skills through hands-on projects.
      </p>
      
      <button onClick={scrollToProjects} className={styles.ctaButton}>
        View Projects
      </button>
    </motion.section>
  );
};

export default Home;
