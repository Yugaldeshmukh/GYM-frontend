import {
  faCalendarDays,
  faChartLine,
  faCreditCard,
  faDumbbell,
  faGaugeHigh,
  faIdBadge,
  faLayerGroup,
  faPeopleGroup,
  faSliders,
  faUsers,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { NavLink } from 'react-router-dom';

import type { NavigationItem } from '../../interfaces/component.interface';

const navigationItems: NavigationItem[] = [
  { href: '/', icon: faGaugeHigh, label: 'Dashboard' },
  { href: '/members', icon: faUsers, label: 'Members' },
  { href: '/trainers', icon: faIdBadge, label: 'Trainers' },
  { href: '/plans', icon: faLayerGroup, label: 'Membership Plans' },
  { href: '/attendance', icon: faCalendarDays, label: 'Attendance' },
  { href: '/payments', icon: faCreditCard, label: 'Payments' },
  { href: '/classes', icon: faPeopleGroup, label: 'Classes' },
  { href: '/reports', icon: faChartLine, label: 'Reports' },
  { href: '/settings', icon: faSliders, label: 'Settings' },
];

const SidebarNav = (): JSX.Element => (
  <aside className="sticky top-0 hidden h-screen w-72 flex-col border-r border-white/10 bg-slate-950/70 px-6 py-8 backdrop-blur xl:flex">
    <div className="mb-8 flex items-center gap-3">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/20 text-primary">
        <FontAwesomeIcon icon={faDumbbell} />
      </div>
      <div>
        <p className="font-display text-xl text-white">GYM OS</p>
        <p className="text-sm text-slate-400">Management Suite</p>
      </div>
    </div>
    <nav className="space-y-2">
      {navigationItems.map((item) => (
        <NavLink
          key={item.href}
          to={item.href}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
              isActive
                ? 'bg-primary text-slate-950'
                : 'text-slate-300 hover:bg-white/5 hover:text-white'
            }`
          }
        >
          <FontAwesomeIcon icon={item.icon} />
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
    <div className="mt-auto rounded-3xl border border-accent/20 bg-accent/10 p-5">
      <p className="text-xs uppercase tracking-[0.28em] text-accent">Coach Note</p>
      <p className="mt-3 text-sm text-slate-300">
        Track revenue, retention, attendance, and class capacity from one command center.
      </p>
    </div>
  </aside>
);

export default SidebarNav;
