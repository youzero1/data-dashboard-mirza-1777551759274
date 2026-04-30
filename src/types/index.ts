export type StatCardData = {
  id: string;
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: string;
  color: string;
};

export type Activity = {
  id: string;
  user: string;
  avatar: string;
  action: string;
  target: string;
  time: string;
};

export type Project = {
  id: string;
  name: string;
  description: string;
  progress: number;
  status: 'active' | 'completed' | 'paused';
  team: string[];
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  email: string;
  avatar: string;
  status: 'online' | 'offline' | 'away';
  department: string;
};

export type NavItem = {
  label: string;
  path: string;
  icon: string;
};
