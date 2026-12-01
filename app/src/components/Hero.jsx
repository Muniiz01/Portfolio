import styles from './Hero.module.css';

export function Hero({ badge, title, subtitle, primaryCta, secondaryCta }) {
  return (
    <section id="topo" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        {badge && <p className={styles.badge}>{badge}</p>}
        <h1 id="hero-title" className={styles.title}>
          {title}
        </h1>
        <p className={styles.subtitle}>{subtitle}</p>

        <div className={styles.actions}>
          <a
            href={primaryCta.href}
            className="btn btn-primary"
            target={primaryCta.external ? '_blank' : undefined}
            rel={primaryCta.external ? 'noopener noreferrer' : undefined}
          >
            {primaryCta.label}
          </a>
          <a href={secondaryCta.href} className="btn btn-secondary">
            {secondaryCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
