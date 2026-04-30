import { TeamMember } from '@/types';
import { getInitials } from '@/lib/utils';
import clsx from 'clsx';
import styles from './Team.module.css';

const members: TeamMember[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    role: 'Product Manager',
    email: 'alice@nexus.io',
    avatar: 'AJ',
    status: 'online',
    department: 'Product',
  },
  {
    id: '2',
    name: 'Bob Smith',
    role: 'Frontend Engineer',
    email: 'bob@nexus.io',
    avatar: 'BS',
    status: 'online',
    department: 'Engineering',
  },
  {
    id: '3',
    name: 'Carol White',
    role: 'UI/UX Designer',
    email: 'carol@nexus.io',
    avatar: 'CW',
    status: 'away',
    department: 'Design',
  },
  {
    id: '4',
    name: 'David Lee',
    role: 'Backend Engineer',
    email: 'david@nexus.io',
    avatar: 'DL',
    status: 'offline',
    department: 'Engineering',
  },
  {
    id: '5',
    name: 'Emma Davis',
    role: 'Data Analyst',
    email: 'emma@nexus.io',
    avatar: 'ED',
    status: 'online',
    department: 'Analytics',
  },
  {
    id: '6',
    name: 'Frank Miller',
    role: 'DevOps Engineer',
    email: 'frank@nexus.io',
    avatar: 'FM',
    status: 'online',
    department: 'Engineering',
  },
];

const STATUS_COLORS: Record<TeamMember['status'], string> = {
  online: 'var(--color-success)',
  away: 'var(--color-warning)',
  offline: 'var(--color-secondary)',
};

export default function TeamPage() {
  return (
    <div className={styles.page}>
      <div className={styles.summary}>
        <div className={styles.summaryCard}>
          <span className={styles.summaryValue}>{members.length}</span>
          <span className={styles.summaryLabel}>Total Members</span>
        </div>
        <div className={styles.summaryCard}>
          <span className={styles.summaryValue}>
            {members.filter((m) => m.status === 'online').length}
          </span>
          <span className={styles.summaryLabel}>Online Now</span>
        </div>
        <div className={styles.summaryCard}>
          <span className={styles.summaryValue}>
            {new Set(members.map((m) => m.department)).size}
          </span>
          <span className={styles.summaryLabel}>Departments</span>
        </div>
      </div>
      <div className={styles.grid}>
        {members.map((member) => (
          <div key={member.id} className={styles.card}>
            <div className={styles.cardTop}>
              <div className={styles.avatarWrap}>
                <div className={styles.avatar}>{getInitials(member.name)}</div>
                <span
                  className={styles.statusDot}
                  style={{ backgroundColor: STATUS_COLORS[member.status] }}
                />
              </div>
              <div className={styles.memberInfo}>
                <span className={styles.memberName}>{member.name}</span>
                <span className={styles.memberRole}>{member.role}</span>
              </div>
            </div>
            <div className={styles.cardDivider} />
            <div className={styles.cardMeta}>
              <div className={styles.metaRow}>
                <span className={styles.metaLabel}>Email</span>
                <span className={styles.metaValue}>{member.email}</span>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaLabel}>Department</span>
                <span className={styles.metaValue}>{member.department}</span>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaLabel}>Status</span>
                <span
                  className={clsx(styles.metaValue, styles.statusLabel)}
                  style={{ color: STATUS_COLORS[member.status] }}
                >
                  {member.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
