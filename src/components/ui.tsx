import type { ReactNode } from 'react';

export const Container = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

export const PageHeader = ({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) => (
  <header className="pt-32 pb-12 md:pb-16">
    <Container>
      <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700 mb-3">{eyebrow}</p>
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">{title}</h1>
      {lead && <p className="mt-4 text-lg text-slate-600 max-w-2xl leading-relaxed">{lead}</p>}
    </Container>
  </header>
);

export const SectionTitle = ({ title, description, action }: { title: string; description?: string; action?: ReactNode }) => (
  <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
    <div>
      <h2 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h2>
      {description && <p className="mt-1 text-slate-600">{description}</p>}
    </div>
    {action}
  </div>
);

export const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`bg-white border border-slate-200 rounded-2xl ${className}`}>{children}</div>
);

export const Tag = ({ children }: { children: ReactNode }) => (
  <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium">
    {children}
  </span>
);

export const StatusBadge = ({ live, children }: { live: boolean; children: ReactNode }) => (
  <span
    className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold ${
      live ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200' : 'bg-amber-50 text-amber-700 ring-1 ring-amber-200'
    }`}
  >
    <span className={`w-1.5 h-1.5 rounded-full ${live ? 'bg-emerald-500' : 'bg-amber-500'}`} />
    {children}
  </span>
);

export const BulletList = ({ items, columns = 1 }: { items: string[]; columns?: 1 | 2 }) => (
  <ul className={`grid gap-x-6 gap-y-2 ${columns === 2 ? 'sm:grid-cols-2' : ''}`}>
    {items.map((item) => (
      <li key={item} className="flex gap-3 text-sm text-slate-600 leading-relaxed">
        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);
