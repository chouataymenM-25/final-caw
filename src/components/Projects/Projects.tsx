import { motion } from 'framer-motion';
import { projects } from '../../constants/projects';
import styles from './Projects.module.css';

const Projects = () => {
  return (
    <section id="projects" className={styles.section}>
      <h2 className={styles.heading}>Selected Projects</h2>
      
      <div className={styles.grid}>
        {projects.map((project) => (
          <motion.div 
            key={project.id}
            className={styles.card}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h3 className={styles.projectTitle}>{project.title}</h3>
            <p className={styles.description}>{project.description}</p>
            
            <div className={styles.techStack}>
              {project.techStack.map((tech) => (
                <span key={tech} className={styles.techTag}>
                  {tech}
                </span>
              ))}
            </div>

            <div className={styles.links}>
              <a 
                href={project.githubUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.link}
              >
                GitHub
              </a>
              {project.liveDemoUrl && (
                <a 
                  href={project.liveDemoUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  Live Demo
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
