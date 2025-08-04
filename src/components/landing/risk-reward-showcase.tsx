'use client';

import * as React from 'react';
import Image from 'next/image';
import Autoplay from 'embla-carousel-autoplay';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Target, ShieldOff, TrendingUp } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';

const trades = [
  {
    asset: 'Bitcoin / U.S. Dollar',
    type: 'Crypto Analysis',
    entry: 119551.41,
    target: 117957.25,
    stopLoss: 119600.00,
    riskRewardRatio: '1:3.2',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'crypto chart',
  },
  {
    asset: 'EUR/USD',
    type: 'Forex Analysis',
    entry: 1.0725,
    target: 1.085,
    stopLoss: 1.068,
    riskRewardRatio: '1:2.8',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'forex chart',
  },
  {
    asset: 'NIFTYBEES',
    type: 'Equity Analysis',
    entry: 245.5,
    target: 265.0,
    stopLoss: 238.0,
    riskRewardRatio: '1:2.6',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'stock chart',
  },
];

const Metric = ({ icon, label, value, colorClass }: { icon: React.ReactNode; label: string; value: string | number; colorClass?: string }) => (
  <div className="flex items-center justify-between py-3 border-b border-border/50 last:border-b-0">
    <div className="flex items-center gap-3">
      {icon}
      <span className="text-muted-foreground">{label}</span>
    </div>
    <span className={`font-semibold ${colorClass}`}>{value}</span>
  </div>
);

export default function RiskRewardShowcase() {
   const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true, stopOnMouseEnter: true })
  );

  return (
    <section id="risk-reward" className="w-full section-padding">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Strategic Trade Analysis
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            We don't just give signals; we provide a clear, calculated strategy for every trade, emphasizing risk management as the key to long-term success.
          </p>
        </div>

        <Carousel
          plugins={[plugin.current]}
          className="w-full"
          opts={{
            align: 'start',
            loop: true,
          }}
          style={{ perspective: '1000px' }}
        >
          <CarouselContent>
            {trades.map((trade, index) => {
              const potentialProfit = Math.abs(trade.target - trade.entry);
              const potentialLoss = Math.abs(trade.entry - trade.stopLoss);

              return (
                <CarouselItem key={index}>
                    <div className="p-1 transition-transform duration-500 ease-in-out hover:scale-[1.02]">
                        <Card className="shadow-2xl overflow-hidden bg-card transition-all duration-500 ease-in-out transform-style-3d hover:shadow-primary/20 hover:shadow-2xl">
                            <div className="grid grid-cols-1 lg:grid-cols-2">
                                <div className="p-8">
                                <CardHeader className="p-0 mb-6">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <Badge variant="secondary">{trade.type}</Badge>
                                            <CardTitle className="mt-2 text-3xl font-bold">
                                                {trade.asset}
                                            </CardTitle>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm text-muted-foreground">Risk/Reward Ratio</p>
                                            <p className="text-2xl font-bold text-primary">{trade.riskRewardRatio}</p>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="p-0">
                                    <div className="space-y-2">
                                    <Metric
                                        icon={<TrendingUp className="h-5 w-5 text-green-500" />}
                                        label="Entry Price"
                                        value={trade.type === 'Forex' ? trade.entry.toFixed(4) : `$${trade.entry.toFixed(2)}`}
                                        />
                                    <Metric
                                        icon={<Target className="h-5 w-5 text-green-500" />}
                                        label="Profit Target"
                                        value={trade.type === 'Forex' ? trade.target.toFixed(4) : `$${trade.target.toFixed(2)}`}
                                        colorClass="text-green-600 dark:text-green-400"
                                    />
                                    <Metric
                                        icon={<ShieldOff className="h-5 w-5 text-red-500" />}
                                        label="Stop-Loss"
                                        value={trade.type === 'Forex' ? trade.stopLoss.toFixed(4) : `$${trade.stopLoss.toFixed(2)}`}
                                        colorClass="text-red-600 dark:text-red-400"
                                    />
                                    </div>
                                    
                                    <div className="mt-8">
                                        <p className="text-sm text-muted-foreground mb-2">Potential Outcome</p>
                                        <div className="relative h-6 w-full bg-red-200 dark:bg-red-900/50 rounded-full overflow-hidden">
                                            <div 
                                                className="absolute left-0 top-0 h-full bg-green-200 dark:bg-green-900/50" 
                                                style={{ width: `${(potentialProfit / (potentialProfit + potentialLoss)) * 100}%` }}>
                                            </div>
                                        </div>
                                        <div className="flex justify-between mt-2 text-sm">
                                            <span className="font-semibold text-green-600 dark:text-green-400">Profit: +{potentialProfit.toFixed(trade.type === 'Forex' ? 4 : 2)}</span>
                                            <span className="font-semibold text-red-600 dark:text-red-400">Loss: -{potentialLoss.toFixed(trade.type === 'Forex' ? 4 : 2)}</span>
                                        </div>
                                    </div>

                                </CardContent>
                                </div>
                                <div className="relative min-h-[300px] lg:min-h-full">
                                <Image 
                                    src={trade.image}
                                    alt="Stock Chart" 
                                    layout="fill"
                                    objectFit="cover"
                                    data-ai-hint={trade.dataAiHint}
                                    className="opacity-70"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent lg:bg-gradient-to-r"></div>
                                </div>
                            </div>
                        </Card>
                    </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}

// Add these to your globals.css if they don't exist
// .transform-style-3d {
//   transform-style: preserve-3d;
// }
//
// .rotate-y-10 {
//   transform: rotateY(10deg);
// }
//
// .backface-hidden {
//   backface-visibility: hidden;
// }


