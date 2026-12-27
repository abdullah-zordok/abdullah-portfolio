import { ContactPage, contactMetadata } from '@/components/v8/contact-page';

export const metadata = contactMetadata('en');

export default function Page() {
  return <ContactPage locale="en" />;
}
