import type { ChildrenProps } from '../../interfaces/component.interface';

interface SectionCardProps extends ChildrenProps {
  title?: string;
}

const SectionCard = ({ children, title }: SectionCardProps): JSX.Element => (
  <section className="rounded-3xl border border-white/10 bg-card p-5 shadow-panel">
    {title ? <h3 className="mb-4 text-lg font-semibold text-white">{title}</h3> : null}
    {children}
  </section>
);

export default SectionCard;
