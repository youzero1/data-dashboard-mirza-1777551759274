import clsx from 'clsx';
import { Project } from '@/types';
import ProgressBar from '@/components/dashboard/ProgressBar';
import styles from './ProjectsList.module.css';

type ProjectsListProps = {
  projects: Project[];
};

const STATUS_COLORS: Record<string, string> = {
  active: 'var(--color-success)',
  completed: 'var(--color-info)',
  paused: 'var(--color-warning)',
};

const PRIORITY_COLORS: Record<string, string> = {
  high: '#ef4444',
  medium: '#f59e0b',
  low: '#22c55e',
};

export default function ProjectsList({ projects }: ProjectsListProps) {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>Active Projects</h2>
      </div>
      <ul className={styles.list}>
        {projects.map((project) => (
          <li key={project.id} className={styles.item}>
            <div className={styles.itemTop}>
              <div className={styles.itemLeft}>
                <span className={styles.projectName}>{project.name}</span>
                <span
                  className={clsx(styles.priority)}
                  style={{ color: PRIORITY_COLORS[project.priority] }}
                >
                  {project.priority} priority
                </span>
              </div>
              <div className={styles.itemRight}>
                <span
                  className={styles.status}
                  style={{ color: STATUS_COLORS[project.status] }}
                >
                  ● {project.status}
                </span>
                <span className={styles.due}>Due {project.dueDate}</span>
              </div>
            </div>
            <div className={styles.progressRow}>
              <ProgressBar
                value={project.progress}
                color={STATUS_COLORS[project.status]}
                size="sm"
              />
              <span className={styles.progressValue}>{project.progress}%</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
