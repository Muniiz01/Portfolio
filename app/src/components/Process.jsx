import { useFadeIn } from '../hooks/useFadeIn';
import styles from './Process.module.css';

export function Process({ id, eyebrow, title, description, steps }) {
  const { ref, isVisible } = useFadeIn();

  return (
    <section
      id={id}
      ref={ref}
      className={`section fade-in ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="process-title"
    >
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">{eyebrow}</p>
          <h2 id="process-title" className="section-title">
            {title}
          </h2>
          <p className="section-description">{description}</p>
        </div>

        <ol className={styles.grid}>
          {steps.map((step, index) => (
            <li key={step.title} className={`card ${styles.step}`}>
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDescription}>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
