import { Bell, Search } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import styles from './Header.module.css';

const PAGE_TITLES: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/analytics': 'Analytics',
  '/projects': 'Projects',
  '/team': 'Team',
  '/settings': 'Settings',
};

export default function Header() {
  const location = useLocation();
  const title = PAGE_TITLES[location.pathname] ?? 'Dashboard';

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <h1 className={styles.title}>{title}</h1>
      </div>
      <div className={styles.right}>
        <div className={styles.searchBox}>
          <Search size={15} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search..."
            className={styles.searchInput}
          />
        </div>
        <button className={styles.iconButton}>
          <Bell size={18} />
          <span className={styles.badge}>3</span>
        </button>
        <div className={styles.avatar}>JD</div>
      </div>
    </header>
  );
}
