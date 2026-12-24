import SiteFonts from '@/components/v8/site-fonts';
import { PortfolioMetrics } from '@/components/v8/metrics';
import { SearchAnalytics } from '@/components/v8/search-analytics';
import { indexable } from '@/lib/page-metadata';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const ga = process.env.PORTFOLIO_GA_ID;
  return <SiteFonts>{children}<PortfolioMetrics />
    {indexable && ga && /^G-[A-Z0-9]+$/.test(ga) && <SearchAnalytics id={ga}/>}
  </SiteFonts>;
}
