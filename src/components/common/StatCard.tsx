import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import type { StatCardProps } from '../../interfaces/component.interface';

const StatCard = ({ helper, icon, label, value }: StatCardProps): JSX.Element => (
  <motion.div
    whileHover={{ y: -4 }}
    className="rounded-3xl border border-white/10 bg-card p-5 shadow-panel"
  >
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{label}</p>
        <h3 className="mt-3 text-3xl font-bold text-white">{value}</h3>
        {helper ? <p className="mt-2 text-sm text-slate-400">{helper}</p> : null}
      </div>
      {icon ? (
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
          <FontAwesomeIcon icon={icon} />
        </span>
      ) : null}
    </div>
  </motion.div>
);

export default StatCard;
