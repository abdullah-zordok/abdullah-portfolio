import { Reader, readerMetadata } from '@/components/v8/reader';
import { guides } from '@/data/guides';

export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map(g=>({slug:g.slug}));
}
type Props = {params:Promise<{slug:string}>};

export async function generateMetadata({params}:Props) {
  return readerMetadata('en', '/insights/' + (await params).slug);
}

export default async function Page({params}:Props) {
  return <Reader locale="en" path={'/insights/' + (await params).slug}/>;
}
