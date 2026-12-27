import { ContactPage, contactMetadata } from '@/components/v8/contact-page';

export const metadata = contactMetadata('ar');

export default function Page() {
  return <ContactPage locale="ar" />;
}
