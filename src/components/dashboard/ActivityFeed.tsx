import { Activity } from '@/types';
import { getInitials } from '@/lib/utils';
import styles from './ActivityFeed.module.css';

type ActivityFeedProps = {
  activities: Activity[];
};

export default function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>Recent Activity</h2>
      </div>
      <ul className={styles.list}>
        {activities.map((activity) => (
          <li key={activity.id} className={styles.item}>
            <div className={styles.avatar}>{getInitials(activity.user)}</div>
            <div className={styles.content}>
              <p className={styles.text}>
                <span className={styles.userName}>{activity.user}</span>
                {' '}{activity.action}{' '}
                <span className={styles.target}>{activity.target}</span>
              </p>
              <span className={styles.time}>{activity.time}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
