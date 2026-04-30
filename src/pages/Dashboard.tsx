import { Users, DollarSign, ShoppingCart, TrendingUp } from 'lucide-react';
import StatCard from '@/components/dashboard/StatCard';
import ActivityFeed from '@/components/dashboard/ActivityFeed';
import ProjectsList from '@/components/dashboard/ProjectsList';
import ChartBar from '@/components/dashboard/ChartBar';
import { Activity, Project } from '@/types';
import styles from './Dashboard.module.css';

const stats = [
  {
    id: '1',
    title: 'Total Revenue',
    value: '$84,250',
    change: 12.5,
    changeLabel: 'vs last month',
    icon: <DollarSign size={20} />,
    accentColor: '#6366f1',
  },
  {
    id: '2',
    title: 'Active Users',
    value: '12,847',
    change: 8.2,
    changeLabel: 'vs last month',
    icon: <Users size={20} />,
    accentColor: '#10b981',
  },
  {
    id: '3',
    title: 'New Orders',
    value: '3,412',
    change: -3.1,
    changeLabel: 'vs last month',
    icon: <ShoppingCart size={20} />,
    accentColor: '#f59e0b',
  },
  {
    id: '4',
    title: 'Growth Rate',
    value: '24.6%',
    change: 4.7,
    changeLabel: 'vs last month',
    icon: <TrendingUp size={20} />,
    accentColor: '#3b82f6',
  },
];

const activities: Activity[] = [
  {
    id: '1',
    user: 'Alice Johnson',
    avatar: 'AJ',
    action: 'commented on',
    target: 'Project Alpha',
    time: '2 minutes ago',
  },
  {
    id: '2',
    user: 'Bob Smith',
    avatar: 'BS',
    action: 'completed task in',
    target: 'Sprint #12',
    time: '15 minutes ago',
  },
  {
    id: '3',
    user: 'Carol White',
    avatar: 'CW',
    action: 'uploaded files to',
    target: 'Design System',
    time: '1 hour ago',
  },
  {
    id: '4',
    user: 'David Lee',
    avatar: 'DL',
    action: 'created a new',
    target: 'Issue #487',
    time: '3 hours ago',
  },
  {
    id: '5',
    user: 'Emma Davis',
    avatar: 'ED',
    action: 'merged PR into',
    target: 'main branch',
    time: 'yesterday',
  },
];

const projects: Project[] = [
  {
    id: '1',
    name: 'Website Redesign',
    description: 'Full redesign of the company website',
    progress: 78,
    status: 'active',
    team: ['AJ', 'BS'],
    dueDate: 'Jan 30',
    priority: 'high',
  },
  {
    id: '2',
    name: 'Mobile App v2',
    description: 'Next version of the mobile application',
    progress: 45,
    status: 'active',
    team: ['CW'],
    dueDate: 'Feb 15',
    priority: 'high',
  },
  {
    id: '3',
    name: 'API Integration',
    description: 'Third-party API integration project',
    progress: 91,
    status: 'active',
    team: ['DL', 'ED'],
    dueDate: 'Jan 25',
    priority: 'medium',
  },
  {
    id: '4',
    name: 'Data Migration',
    description: 'Legacy data migration to new system',
    progress: 30,
    status: 'paused',
    team: ['AJ'],
    dueDate: 'Mar 10',
    priority: 'low',
  },
];

const chartData = [
  { label: 'Mon', value: 42 },
  { label: 'Tue', value: 68 },
  { label: 'Wed', value: 55 },
  { label: 'Thu', value: 89 },
  { label: 'Fri', value: 73 },
  { label: 'Sat', value: 48 },
  { label: 'Sun', value: 35 },
];

export default function DashboardPage() {
  return (
    <div className={styles.page}>
      <div className={styles.statsGrid}>
        {stats.map((stat) => (
          <StatCard
            key={stat.id}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            changeLabel={stat.changeLabel}
            icon={stat.icon}
            accentColor={stat.accentColor}
          />
        ))}
      </div>
      <div className={styles.midGrid}>
        <ChartBar data={chartData} title="Weekly Revenue" />
        <ActivityFeed activities={activities} />
      </div>
      <div className={styles.bottomGrid}>
        <ProjectsList projects={projects} />
      </div>
    </div>
  );
}
