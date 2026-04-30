import styles from './ChartBar.module.css';

type ChartBarProps = {
  data: { label: string; value: number }[];
  title: string;
};

export default function ChartBar({ data, title }: ChartBarProps) {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>{title}</h2>
      </div>
      <div className={styles.chartArea}>
        <div className={styles.bars}>
          {data.map((d) => (
            <div key={d.label} className={styles.barGroup}>
              <div className={styles.barWrap}>
                <div
                  className={styles.bar}
                  style={{ height: `${(d.value / max) * 100}%` }}
                />
              </div>
              <span className={styles.barLabel}>{d.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
