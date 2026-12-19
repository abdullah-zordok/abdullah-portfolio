import { GeistSans } from 'geist/font/sans';
import { BoardMotion } from '@/components/motion/board-motion';
import { ThemeToggle } from '@/components/theme-toggle';
import './preview.css';

export const metadata = { title: 'API · Motion preview', robots: { index: false, follow: false } };

export default function OwnerMotionPreview() {
  return <main id="main" className={`owner-motion-preview ${GeistSans.className}`}>
    <div className="preview-heading"><h1>Motion preview</h1><ThemeToggle /></div>
    <BoardMotion ownerPreview />
  </main>;
}
