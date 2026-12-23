import styles from './ticket-widget.module.css';

export function TicketLogo() {
  return (
    <svg
      className={styles.logo}
      viewBox="0 0 140 28"
      role="img"
      aria-label="Flight42 logo"
      fill="currentColor">
      <path d="M6 14 L20 4 L22 6 L14 14 L22 22 L20 24 Z" />
      <text x="30" y="19" fontSize="16" fontWeight="800" letterSpacing="0.5">
        Flight42
      </text>
    </svg>
  );
}
