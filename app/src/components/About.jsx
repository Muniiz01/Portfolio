import { useFadeIn } from '../hooks/useFadeIn';
import styles from './About.module.css';

export function About({ id, eyebrow, title, paragraph, highlights }) {
  const { ref, isVisible } = useFadeIn();

  return (
    <section
      id={id}
      ref={ref}
      className={`section fade-in ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="about-title"
    >
      <div className="container">
        <div className={`card ${styles.box}`}>
          <div className={styles.content}>
            <p className="section-eyebrow">{eyebrow}</p>
            <h2 id="about-title" className="section-title">
              {title}
            </h2>
            <p className={styles.paragraph}>{paragraph}</p>
          </div>

          {highlights && highlights.length > 0 && (
            <ul className={styles.highlights} aria-label="Principais diferenciais">
              {highlights.map((item) => (
                <li key={item} className={styles.highlightItem}>
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
