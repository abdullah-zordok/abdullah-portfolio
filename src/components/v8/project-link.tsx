'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, type ComponentProps } from 'react';

type ProjectLinkProps = ComponentProps<typeof Link> & { href: string; archiveHref?: string };

function OriginLink({ archiveHref, href, ...props }: ProjectLinkProps) {
  const fromArchive = useSearchParams().get('from') === 'work';
  return <Link {...props} href={fromArchive ? archiveHref ?? href + '?from=work' : href} />;
}

// Keep project pages static while preserving the listing that opened the project.
export function ProjectLink({ archiveHref, ...props }: ProjectLinkProps) {
  return <Suspense fallback={<Link {...props} />}>
    <OriginLink {...props} archiveHref={archiveHref} />
  </Suspense>;
}
