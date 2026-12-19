'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';
import { useViewOptions } from './view-options';

type ProjectLinkProps = ComponentProps<typeof Link> & { href: string; archiveHref?: string };

// Carry the originating list through adjacent projects, but start each gallery on desktop.
export function ProjectLink({ archiveHref, href, ...props }: ProjectLinkProps) {
  const options = useViewOptions();
  let destination = href;
  if (options.get('from') === 'work') {
    destination = archiveHref ?? href + '?from=work';
  } else if (options.get('projects') === 'all') {
    const [path, hash] = href.split('#');
    destination = path + '?projects=all' + (hash ? '#' + hash : '');
  }
  return <Link prefetch={false} {...props} href={destination} />;
}
