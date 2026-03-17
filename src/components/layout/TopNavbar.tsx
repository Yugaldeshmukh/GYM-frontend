import { faBell, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const TopNavbar = (): JSX.Element => (
  <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
    <div>
      <p className="text-sm text-slate-400">Welcome back</p>
      <h2 className="font-display text-2xl text-white">Gym performance at a glance</h2>
    </div>
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-card px-4 py-3 text-slate-400">
        <FontAwesomeIcon icon={faMagnifyingGlass} />
        <span className="text-sm">Search dashboard modules</span>
      </div>
      <button
        type="button"
        className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-card text-slate-300"
      >
        <FontAwesomeIcon icon={faBell} />
      </button>
    </div>
  </div>
);

export default TopNavbar;
