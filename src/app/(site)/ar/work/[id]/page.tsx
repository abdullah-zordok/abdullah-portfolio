import { notFound } from 'next/navigation';
import { V8Project } from '@/components/v8/project';
import { v8Projects } from '@/data/portfolio-v8';

export const dynamicParams = false;
export function generateStaticParams() {
  return v8Projects.map(project => ({ id: project.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = v8Projects.find(item => item.id === id);
  return { title: project ? project.name.ar + ' · ملف الأعمال' : '404', description: project?.intro.ar };
}

export default async function V8ArabicProject({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!v8Projects.some(project => project.id === id)) notFound();
  return <V8Project locale="ar" id={id} />;
}

