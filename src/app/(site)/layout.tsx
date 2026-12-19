import SiteFonts from '@/components/v8/site-fonts';
import { PortfolioMetrics } from '@/components/v8/metrics';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteFonts>{children}<PortfolioMetrics /></SiteFonts>;
}
