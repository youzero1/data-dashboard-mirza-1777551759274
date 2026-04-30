import { useState } from 'react';
import styles from './Settings.module.css';

type SettingsSection = 'profile' | 'notifications' | 'security' | 'appearance';

const SECTIONS: { key: SettingsSection; label: string }[] = [
  { key: 'profile', label: 'Profile' },
  { key: 'notifications', label: 'Notifications' },
  { key: 'security', label: 'Security' },
  { key: 'appearance', label: 'Appearance' },
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState<SettingsSection>('profile');
  const [name, setName] = useState('Jane Doe');
  const [email, setEmail] = useState('jane@nexus.io');
  const [bio, setBio] = useState('Administrator at Nexus');

  return (
    <div className={styles.page}>
      <div className={styles.sidebar}>
        {SECTIONS.map((s) => (
          <button
            key={s.key}
            className={activeSection === s.key ? `${styles.sidebarItem} ${styles.active}` : styles.sidebarItem}
            onClick={() => setActiveSection(s.key)}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className={styles.content}>
        {activeSection === 'profile' && (
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Profile Settings</h2>
            <p className={styles.sectionDesc}>Manage your personal information.</p>
            <div className={styles.avatarRow}>
              <div className={styles.avatar}>JD</div>
              <div>
                <p className={styles.avatarName}>{name}</p>
                <p className={styles.avatarRole}>Administrator</p>
              </div>
            </div>
            <div className={styles.form}>
              <div className={styles.field}>
                <label className={styles.label}>Full Name</label>
                <input
                  type="text"
                  className={styles.input}
                  value={name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Email Address</label>
                <input
                  type="email"
                  className={styles.input}
                  value={email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Bio</label>
                <textarea
                  className={styles.textarea}
                  value={bio}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setBio(e.target.value)}
                  rows={3}
                />
              </div>
              <button className={styles.saveBtn}>Save Changes</button>
            </div>
          </div>
        )}
        {activeSection === 'notifications' && (
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Notification Preferences</h2>
            <p className={styles.sectionDesc}>Choose what notifications you receive.</p>
            <div className={styles.toggleList}>
              {['Email Notifications', 'Push Notifications', 'Project Updates', 'Team Activity', 'Weekly Reports'].map((label) => (
                <div key={label} className={styles.toggleRow}>
                  <span className={styles.toggleLabel}>{label}</span>
                  <label className={styles.switch}>
                    <input type="checkbox" defaultChecked />
                    <span className={styles.slider} />
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeSection === 'security' && (
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Security Settings</h2>
            <p className={styles.sectionDesc}>Manage your account security.</p>
            <div className={styles.form}>
              <div className={styles.field}>
                <label className={styles.label}>Current Password</label>
                <input type="password" className={styles.input} placeholder="••••••••" />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>New Password</label>
                <input type="password" className={styles.input} placeholder="••••••••" />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Confirm New Password</label>
                <input type="password" className={styles.input} placeholder="••••••••" />
              </div>
              <button className={styles.saveBtn}>Update Password</button>
            </div>
          </div>
        )}
        {activeSection === 'appearance' && (
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Appearance</h2>
            <p className={styles.sectionDesc}>Customize the look and feel of your dashboard.</p>
            <div className={styles.themeGrid}>
              {['System', 'Light', 'Dark'].map((theme) => (
                <div key={theme} className={styles.themeCard}>
                  <div className={styles.themePreview} data-theme={theme.toLowerCase()} />
                  <span className={styles.themeLabel}>{theme}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
