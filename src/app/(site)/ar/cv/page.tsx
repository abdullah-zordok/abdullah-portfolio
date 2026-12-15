import { CVPage } from '@/components/v8/cv';
import { cvCopy } from '@/data/cv';

export const metadata = { title: cvCopy.ar.title + ' · ' + cvCopy.ar.sample };

export default function Page() {
  return <CVPage locale="ar" />;
}
