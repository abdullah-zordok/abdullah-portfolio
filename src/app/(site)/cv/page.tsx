import { CVPage } from '@/components/v8/cv';
import { cvCopy } from '@/data/cv';

export const metadata = { title: cvCopy.en.title + ' · ' + cvCopy.en.sample };

export default function Page() {
  return <CVPage locale="en" />;
}
