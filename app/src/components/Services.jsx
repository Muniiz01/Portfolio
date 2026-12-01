import { useFadeIn } from '../hooks/useFadeIn';
import styles from './Services.module.css';

export function Services({ id, eyebrow, title, description, items }) {
  const { ref, isVisible } = useFadeIn();

  return (
    <section
      id={id}
      ref={ref}
      className={`section fade-in ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="services-title"
    >
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">{eyebrow}</p>
          <h2 id="services-title" className="section-title">
            {title}
          </h2>
          <p className="section-description">{description}</p>
        </div>

        <div className={styles.grid}>
          {items.map((service, index) => (
            <article key={service.title} className={`card ${styles.card}`}>
              <span className={styles.index} aria-hidden="true">
                0{index + 1}
              </span>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDescription}>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
