import { pageMetadata } from '@/lib/page-metadata';
import { V8Home } from '@/components/v8/home';

export const metadata = pageMetadata('en', 'home');

export default function V8EnglishHome() {
  return <V8Home locale="en" />;
}
