import { useState } from 'react';
import clsx from 'clsx';
import { Plus, Search } from 'lucide-react';
import ProgressBar from '@/components/dashboard/ProgressBar';
import { Project } from '@/types';
import styles from './Projects.module.css';

const allProjects: Project[] = [
  {
    id: '1',
    name: 'Website Redesign',
    description: 'Full redesign of the company website with new brand identity.',
    progress: 78,
    status: 'active',
    team: ['AJ', 'BS', 'CW'],
    dueDate: 'Jan 30, 2025',
    priority: 'high',
  },
  {
    id: '2',
    name: 'Mobile App v2',
    description: 'Next version of the mobile application with improved UX.',
    progress: 45,
    status: 'active',
    team: ['CW', 'DL'],
    dueDate: 'Feb 15, 2025',
    priority: 'high',
  },
  {
    id: '3',
    name: 'API Integration',
    description: 'Third-party API integration for payment and logistics.',
    progress: 91,
    status: 'active',
    team: ['DL', 'ED'],
    dueDate: 'Jan 25, 2025',
    priority: 'medium',
  },
  {
    id: '4',
    name: 'Data Migration',
    description: 'Legacy data migration to new cloud infrastructure.',
    progress: 30,
    status: 'paused',
    team: ['AJ'],
    dueDate: 'Mar 10, 2025',
    priority: 'low',
  },
  {
    id: '5',
    name: 'Analytics Dashboard',
    description: 'Internal analytics and reporting dashboard.',
    progress: 100,
    status: 'completed',
    team: ['BS', 'ED'],
    dueDate: 'Dec 20, 2024',
    priority: 'medium',
  },
  {
    id: '6',
    name: 'Security Audit',
    description: 'Comprehensive security review and penetration testing.',
    progress: 60,
    status: 'active',
    team: ['AJ', 'DL'],
    dueDate: 'Feb 28, 2025',
    priority: 'high',
  },
];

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

type FilterStatus = 'all' | 'active' | 'completed' | 'paused';

export default function ProjectsPage() {
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [search, setSearch] = useState('');

  const filtered = allProjects.filter((p) => {
    const matchesStatus = filter === 'all' || p.status === filter;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <div className={styles.filters}>
          {(['all', 'active', 'completed', 'paused'] as FilterStatus[]).map((f) => (
            <button
              key={f}
              className={clsx(styles.filterBtn, filter === f && styles.active)}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div className={styles.actions}>
          <div className={styles.searchBox}>
            <Search size={14} className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          <button className={styles.addBtn}>
            <Plus size={16} />
            New Project
          </button>
        </div>
      </div>

      <div className={styles.grid}>
        {filtered.map((project) => (
          <div key={project.id} className={styles.card}>
            <div className={styles.cardTop}>
              <div className={styles.cardMeta}>
                <span
                  className={styles.priority}
                  style={{ color: PRIORITY_COLORS[project.priority] }}
                >
                  ● {project.priority}
                </span>
                <span
                  className={styles.status}
                  style={{ color: STATUS_COLORS[project.status] }}
                >
                  {project.status}
                </span>
              </div>
              <h3 className={styles.projectName}>{project.name}</h3>
              <p className={styles.projectDesc}>{project.description}</p>
            </div>
            <div className={styles.cardBottom}>
              <div className={styles.progressSection}>
                <div className={styles.progressHeader}>
                  <span className={styles.progressLabel}>Progress</span>
                  <span className={styles.progressValue}>{project.progress}%</span>
                </div>
                <ProgressBar value={project.progress} color={STATUS_COLORS[project.status]} />
              </div>
              <div className={styles.cardFooter}>
                <div className={styles.team}>
                  {project.team.map((member) => (
                    <div key={member} className={styles.teamAvatar}>{member}</div>
                  ))}
                </div>
                <span className={styles.dueDate}>Due {project.dueDate}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
