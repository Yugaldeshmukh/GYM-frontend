interface EmptyStateProps {
  description: string;
}

const EmptyState = ({ description }: EmptyStateProps): JSX.Element => (
  <div className="rounded-3xl border border-dashed border-white/10 bg-slate-950/30 px-6 py-10 text-center text-slate-400">
    {description}
  </div>
);

export default EmptyState;
