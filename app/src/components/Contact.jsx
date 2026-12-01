import { useFadeIn } from '../hooks/useFadeIn';
import styles from './Contact.module.css';

export function Contact({
  id,
  eyebrow,
  title,
  description,
  whatsappLabel,
  whatsappHref,
  emailLabel,
  emailHref,
  emailAddress,
}) {
  const { ref, isVisible } = useFadeIn();

  return (
    <section
      id={id}
      ref={ref}
      className={`section fade-in ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div className={`card ${styles.box}`}>
          <p className="section-eyebrow">{eyebrow}</p>
          <h2 id="contact-title" className={styles.title}>
            {title}
          </h2>
          <p className={styles.description}>{description}</p>

          <div className={styles.actions}>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn btn-primary ${styles.whatsappBtn}`}
            >
              {whatsappLabel}
            </a>

            <a href={emailHref} className={styles.emailLink}>
              {emailLabel}: <span>{emailAddress}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
