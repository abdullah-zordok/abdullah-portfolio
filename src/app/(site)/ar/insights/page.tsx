import { Reader, readerMetadata } from '@/components/v8/reader';

export const metadata = readerMetadata('ar', '/insights');

export default function Page() {
  return <Reader locale="ar" path="/insights"/>;
}
