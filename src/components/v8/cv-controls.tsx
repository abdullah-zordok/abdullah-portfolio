'use client';

import type { ReactNode } from 'react';
import { V8Icon } from './art';
import { updateView, useViewOptions } from './view-options';

export function PrintCV({ children }: { children: ReactNode }) {
  return <button className="v8-btn v8-btn--secondary" onClick={() => window.print()} type="button">{children}</button>;
}

export function CVDetails({ section, label, children }: {
  section: 'experience' | 'education'; label: string; children: ReactNode;
}) {
  const options = useViewOptions();
  const defaultOpen = section === 'experience';
  const expanded = defaultOpen ? options.get(section) !== 'closed' : options.get(section) === 'open';
  return <>
    <button type="button" aria-expanded={expanded} aria-controls={'cv-' + section}
      onClick={() => updateView({ [section]: expanded === defaultOpen ? (expanded ? 'closed' : 'open') : null })}>
      {label}
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
      </svg>
    </button>
    <p id={'cv-' + section} className="cv-extra" data-collapsed={!expanded}>{children}</p>
  </>;
}

const icons = { experience: 'desktop', projects: 'image', skills: 'brand', education: 'document' } as const;
type Section = keyof typeof icons;
const filters = ['all', 'experience', 'projects', 'skills', 'education'] as const;

export function CVSections({ label, labels, entries, children }: {
  label: string;
  labels: Record<Section | 'all', string>;
  entries: Record<Section, ReactNode>;
  children: ReactNode;
}) {
  const options = useViewOptions();
  const filter = filters.find(key => key === options.get('filter')) ?? 'all';
  return <div className="cv-layout">
    <div role="group" aria-label={label} className="cv-filters">
      {filters.map(key => <button key={key} type="button" data-filter={key} aria-pressed={key === filter}
        onClick={() => updateView({ filter: key === 'all' ? null : key })}>
        {labels[key]}<V8Icon name="arrow" className="v8-flip" />
      </button>)}
    </div>
    <div className="cv-sections" aria-live="polite" data-filtered={filter !== 'all'}>
      {filters.map(key => key !== 'all' &&
        <section key={key} className="cv-entry" data-place={key} data-reveal data-collapsed={filter !== 'all' && filter !== key}>
          <h2><V8Icon name={icons[key]} size={24} />{labels[key]}</h2>
          {entries[key]}
        </section>)}
      {children}
    </div>
  </div>;
}
