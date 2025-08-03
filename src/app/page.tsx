import Hero from '@/components/landing/hero';
import Services from '@/components/landing/services';
import Pricing from '@/components/landing/pricing';
import CandlestickAnalyzer from '@/components/landing/candlestick-analyzer';
import Testimonials from '@/components/landing/testimonials';
import TrendingStocks from '@/components/landing/trending-stocks';
import { RunningDisclaimer } from '@/components/layout/running-disclaimer';

export default function Home() {
  return (
    <>
      <Hero />
      <RunningDisclaimer />
      <Services />
      <TrendingStocks />
      <Pricing />
      <Testimonials />
      <CandlestickAnalyzer />
    </>
  );
}
