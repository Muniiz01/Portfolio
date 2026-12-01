import styles from './Footer.module.css';

export function Footer({ ownerName, githubUrl, location }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copy}>
          © {currentYear} {ownerName}
          {location ? ` · ${location}` : ''}
        </p>

        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            GitHub
          </a>
        )}
      </div>
    </footer>
  );
}
