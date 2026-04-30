import clsx from 'clsx';
import styles from './ProgressBar.module.css';

type ProgressBarProps = {
  value: number;
  color?: string;
  size?: 'sm' | 'md';
};

export default function ProgressBar({ value, color, size = 'md' }: ProgressBarProps) {
  return (
    <div className={clsx(styles.track, size === 'sm' && styles.sm)}>
      <div
        className={styles.fill}
        style={{
          width: `${Math.min(100, Math.max(0, value))}%`,
          backgroundColor: color ?? 'var(--color-primary)',
        }}
      />
    </div>
  );
}
