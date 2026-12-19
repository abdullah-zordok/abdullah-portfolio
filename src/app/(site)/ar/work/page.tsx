import { pageMetadata } from '@/lib/page-metadata';
import { V8WorkIndex } from '@/components/v8/work-section';

export const metadata = pageMetadata('ar', 'work');

export default function ArabicWorkPage() {
  return <V8WorkIndex locale="ar" />;
}
