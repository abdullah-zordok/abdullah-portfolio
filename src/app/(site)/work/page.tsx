import { pageMetadata } from '@/lib/page-metadata';
import { V8WorkIndex } from '@/components/v8/work-section';

export const metadata = pageMetadata('en', 'work');

export default function WorkPage() {
  return <V8WorkIndex locale="en" />;
}
