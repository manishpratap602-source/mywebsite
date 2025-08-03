import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

function Candlestick({ animation, colorClass, delay }: { animation: string; colorClass: string; delay: string }) {
  return (
    <div className="relative w-4 h-full flex items-end">
      <div
        className={`w-full ${colorClass} rounded-t-sm`}
        style={{
          animation: `${animation} 12s ease-in-out infinite`,
          animationDelay: delay,
        }}
      />
    </div>
  );
}

function CandlestickAnimation() {
    const candles = [
        { animation: 'rise-fall-1', delay: '0s' },
        { animation: 'rise-fall-2', delay: '-1s' },
        { animation: 'rise-fall-3', delay: '-2s' },
        { animation: 'rise-fall-4', delay: '-3s' },
        { animation: 'rise-fall-5', delay: '-4s' },
        { animation: 'rise-fall-1', delay: '-5s' },
        { animation: 'rise-fall-2', delay: '-6s' },
        { animation: 'rise-fall-3', delay: '-7s' },
        { animation: 'rise-fall-4', delay: '-8s' },
        { animation: 'rise-fall-5', delay: '-9s' },
        { animation: 'rise-fall-1', delay: '-10s' },
        { animation: 'rise-fall-2', delay: '-11s' },
    ];
    
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background"></div>
        <div className="absolute inset-0 flex justify-around items-end h-full opacity-10 dark:opacity-5">
            {candles.map((candle, i) => (
                <Candlestick key={i} {...candle} colorClass={i % 2 === 0 ? 'bg-primary' : 'bg-destructive'} />
            ))}
        </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden section-padding">
        <CandlestickAnimation />
        <div className="container relative z-10 mx-auto max-w-7xl text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-primary sm:text-5xl md:text-6xl lg:text-7xl">
                Navigate the Markets with <span className="text-accent">Confidence</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
                Unlock expert insights and data-driven strategies for the stock and forex markets. Let Stock Bazaar be your trusted guide to financial growth.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Button size="lg" asChild>
                    <Link href="#pricing">
                        View Pricing Plans
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                    <Link href="/contact">
                        Book a Consultation
                    </Link>
                </Button>
            </div>
        </div>
    </section>
  );
}
