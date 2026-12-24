import { Reader, readerMetadata } from '@/components/v8/reader';

export const metadata = readerMetadata('ar', '/about');

export default function Page() {
  return <Reader locale="ar" path="/about"/>;
}
