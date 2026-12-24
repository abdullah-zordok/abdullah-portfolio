import { Reader, readerMetadata } from '@/components/v8/reader';

export const metadata = readerMetadata('en', '/insights');

export default function Page() {
  return <Reader locale="en" path="/insights"/>;
}
