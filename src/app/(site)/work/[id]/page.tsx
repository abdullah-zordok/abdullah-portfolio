import { pageMetadata } from '@/lib/page-metadata';
import { notFound } from 'next/navigation';
import { V8Project } from '@/components/v8/project';
import { projects as v8Projects } from '@/data/work';

export const dynamicParams = false;
export function generateStaticParams() {
  return v8Projects.map(project => ({ id: project.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = v8Projects.find(item => item.id === id);
  if (!project) notFound();
  return pageMetadata('en', project);
}

export default async function V8EnglishProject({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!v8Projects.some(project => project.id === id)) notFound();
  return <V8Project locale="en" id={id} />;
}
