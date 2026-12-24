import { Reader, readerMetadata } from '@/components/v8/reader';
import { offers, serviceSlugs } from '@/data/services';

export const dynamicParams = false;
export function generateStaticParams() {
  return offers.map(o=>({slug:serviceSlugs[o.id]}));
}
type Props = {params:Promise<{slug:string}>};

export async function generateMetadata({params}:Props) {
  return readerMetadata('en', '/services/' + (await params).slug);
}

export default async function Page({params}:Props) {
  return <Reader locale="en" path={'/services/' + (await params).slug}/>;
}
