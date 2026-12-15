export const navigation = [
  { id: 'projects', label: 'Projects' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'courses', label: 'Courses' },
  { id: 'about', label: 'About' },
] as const;

export type ProjectPlaceholder = {
  id: string;
  title: string;
  description: string;
  cover: 'workspace' | 'mobile' | 'code';
  category: string;
  featured?: boolean;
};

export const projects: ProjectPlaceholder[] = [
  { id: 'featured', title: 'Featured project title', description: 'A place for the problem, your contribution, and the outcome. Real project details will be added in the content phase.', category: 'Featured layout', cover: 'workspace', featured: true },
  { id: 'secondary-a', title: 'Project title goes here', description: 'A short project description will go here. This is a layout sample, not a real project.', category: 'Project placeholder', cover: 'mobile' },
  { id: 'secondary-b', title: 'Another project title', description: 'A short project description will go here. This is a layout sample, not a real project.', category: 'Project placeholder', cover: 'code' },
];

export const testimonials = [
  { type: 'image', title: 'Screenshot', caption: 'A real feedback screenshot will go here.' },
  { type: 'audio', title: 'Audio', caption: 'An audio testimonial can be added later.' },
  { type: 'video', title: 'Video', caption: 'Reserved for a real video testimonial.' },
  { type: 'quote', title: 'Text', caption: 'Written feedback will appear here once supplied.' },
] as const;
