import { useFadeIn } from '../hooks/useFadeIn';
import styles from './Portfolio.module.css';

export function Portfolio({ id, eyebrow, title, description, projects, linkLabel }) {
  const { ref, isVisible } = useFadeIn();

  return (
    <section
      id={id}
      ref={ref}
      className={`section fade-in ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="portfolio-title"
    >
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">{eyebrow}</p>
          <h2 id="portfolio-title" className="section-title">
            {title}
          </h2>
          <p className="section-description">{description}</p>
        </div>

        <div className={styles.grid}>
          {projects.map((project) => (
            <article key={project.id} className={`card ${styles.card}`}>
              <div className={styles.imageWrapper}>
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className={styles.image}
                  loading="lazy"
                />
              </div>

              <div className={styles.content}>
                <div className={styles.meta}>
                  <span className={styles.type}>{project.type}</span>
                </div>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectSummary}>{project.summary}</p>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  {linkLabel}
                  <span aria-hidden="true"> →</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
