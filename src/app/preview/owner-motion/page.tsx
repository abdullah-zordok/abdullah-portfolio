import { BoardMotion } from '@/components/motion/board-motion';
import './preview.css';

export const metadata = { title: 'API · Motion preview', robots: { index: false, follow: false } };

export default function OwnerMotionPreview() {
  return <main id="main" className="owner-motion-preview">
    <h1>Motion preview</h1>
    <BoardMotion ownerPreview />
  </main>;
}
