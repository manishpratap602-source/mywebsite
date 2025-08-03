import Hero from '@/components/landing/hero';
import Services from '@/components/landing/services';
import Pricing from '@/components/landing/pricing';
import CandlestickAnalyzer from '@/components/landing/candlestick-analyzer';
import Testimonials from '@/components/landing/testimonials';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Pricing />
      <Testimonials />
      <CandlestickAnalyzer />
    </>
  );
}
