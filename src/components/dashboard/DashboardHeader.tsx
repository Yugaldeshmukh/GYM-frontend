interface DashboardHeaderProps {
  description: string;
  eyebrow?: string;
  title: string;
}

const DashboardHeader = ({
  description,
  eyebrow = 'Fitness SaaS',
  title,
}: DashboardHeaderProps): JSX.Element => (
  <header className="mb-8 flex flex-col gap-3">
    <p className="text-xs uppercase tracking-[0.35em] text-accent">{eyebrow}</p>
    <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <h1 className="font-display text-4xl text-white">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">{description}</p>
      </div>
    </div>
  </header>
);

export default DashboardHeader;
