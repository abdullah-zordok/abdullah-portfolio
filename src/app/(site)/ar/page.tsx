import { pageMetadata } from '@/lib/page-metadata';
import { V8Home } from '@/components/v8/home';

export const metadata = pageMetadata('ar', 'home');

export default function V8ArabicHome() {
  return <V8Home locale="ar" />;
}
