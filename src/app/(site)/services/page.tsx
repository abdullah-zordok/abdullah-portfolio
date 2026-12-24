import { ServicesPage } from '@/components/v8/services';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata('en', 'services');

export default function Page() {
  return <ServicesPage locale="en" />;
}
