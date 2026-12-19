import { pageMetadata } from '@/lib/page-metadata';
import { CVPage } from '@/components/v8/cv';
import { notFound } from 'next/navigation';
import { showSection } from '@/data/profile';

export const metadata = pageMetadata('ar', 'cv');

export default function Page() {
  if (!showSection('cv')) notFound();
  return <CVPage locale="ar" />;
}
