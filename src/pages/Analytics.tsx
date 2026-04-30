import ChartBar from '@/components/dashboard/ChartBar';
import styles from './Analytics.module.css';

const monthlyData = [
  { label: 'Jan', value: 65 },
  { label: 'Feb', value: 78 },
  { label: 'Mar', value: 52 },
  { label: 'Apr', value: 91 },
  { label: 'May', value: 83 },
  { label: 'Jun', value: 74 },
  { label: 'Jul', value: 88 },
  { label: 'Aug', value: 95 },
  { label: 'Sep', value: 70 },
  { label: 'Oct', value: 62 },
  { label: 'Nov', value: 80 },
  { label: 'Dec', value: 99 },
];

const trafficData = [
  { label: 'Direct', value: 40 },
  { label: 'Search', value: 75 },
  { label: 'Social', value: 55 },
  { label: 'Email', value: 30 },
  { label: 'Referral', value: 48 },
];

const metricCards = [
  { label: 'Page Views', value: '1.24M', change: '+18%' },
  { label: 'Unique Visitors', value: '348K', change: '+12%' },
  { label: 'Avg. Session', value: '4m 32s', change: '+5%' },
  { label: 'Bounce Rate', value: '28.4%', change: '-3%' },
];

export default function AnalyticsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.metricsGrid}>
        {metricCards.map((m) => (
          <div key={m.label} className={styles.metricCard}>
            <span className={styles.metricLabel}>{m.label}</span>
            <span className={styles.metricValue}>{m.value}</span>
            <span className={styles.metricChange}>{m.change}</span>
          </div>
        ))}
      </div>
      <div className={styles.charts}>
        <ChartBar data={monthlyData} title="Monthly Performance" />
        <ChartBar data={trafficData} title="Traffic Sources" />
      </div>
    </div>
  );
}
