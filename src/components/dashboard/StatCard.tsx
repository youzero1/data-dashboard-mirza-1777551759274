import clsx from 'clsx';
import { TrendingUp, TrendingDown } from 'lucide-react';
import styles from './StatCard.module.css';

type StatCardProps = {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: React.ReactNode;
  accentColor: string;
};

export default function StatCard({
  title,
  value,
  change,
  changeLabel,
  icon,
  accentColor,
}: StatCardProps) {
  const isPositive = change >= 0;

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <div className={styles.info}>
          <span className={styles.title}>{title}</span>
          <span className={styles.value}>{value}</span>
        </div>
        <div className={styles.iconWrap} style={{ backgroundColor: accentColor }}>
          {icon}
        </div>
      </div>
      <div className={styles.bottom}>
        <span
          className={clsx(
            styles.change,
            isPositive ? styles.positive : styles.negative
          )}
        >
          {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {isPositive ? '+' : ''}{change}%
        </span>
        <span className={styles.changeLabel}>{changeLabel}</span>
      </div>
    </div>
  );
}
