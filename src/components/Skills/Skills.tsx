import { motion } from 'framer-motion';
import { skills } from '../../constants/skills';
import styles from './Skills.module.css';

const Skills = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Technical Skills</h2>
        
        <div className={styles.categoryGroup}>
          <h3 className={styles.categoryTitle}>Languages</h3>
          <ul className={styles.skillList}>
            {skills.languages.map((skill, index) => (
              <motion.li 
                key={skill}
                className={styles.skillItem}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                {skill}
              </motion.li>
            ))}
          </ul>
        </div>

        <div className={styles.categoryGroup}>
          <h3 className={styles.categoryTitle}>Frameworks & Libraries</h3>
          <ul className={styles.skillList}>
            {skills.frameworks.map((skill, index) => (
              <motion.li 
                key={skill}
                className={styles.skillItem}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                {skill}
              </motion.li>
            ))}
          </ul>
        </div>

        <div className={styles.categoryGroup}>
          <h3 className={styles.categoryTitle}>Tools & Environment</h3>
          <ul className={styles.skillList}>
            {skills.tools.map((skill, index) => (
              <motion.li 
                key={skill}
                className={styles.skillItem}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                {skill}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;
