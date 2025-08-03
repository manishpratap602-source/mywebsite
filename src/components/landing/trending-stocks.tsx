'use client';

import { useState, useEffect, useRef } from 'react';
import Autoplay from 'embla-carousel-autoplay';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

type Stock = {
  name: string;
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
};

const initialPositiveStocks: Stock[] = [
  { name: 'Reliance Industries', symbol: 'RELIANCE', price: 2950.75, change: 45.50, changePercent: 1.57 },
  { name: 'Tata Consultancy', symbol: 'TCS', price: 3890.10, change: 62.30, changePercent: 1.63 },
  { name: 'HDFC Bank', symbol: 'HDFCBANK', price: 1530.45, change: 22.15, changePercent: 1.47 },
  { name: 'Infosys', symbol: 'INFY', price: 1655.20, change: 25.80, changePercent: 1.58 },
  { name: 'ICICI Bank', symbol: 'ICICIBANK', price: 1105.90, change: 18.25, changePercent: 1.68 },
];

const initialNegativeStocks: Stock[] = [
  { name: 'Bajaj Finance', symbol: 'BAJFINANCE', price: 7150.80, change: -112.40, changePercent: -1.55 },
  { name: 'Bharti Airtel', symbol: 'BHARTIARTL', price: 1210.60, change: -15.75, changePercent: -1.28 },
  { name: 'Hindustan Unilever', symbol: 'HINDUNILVR', price: 2480.30, change: -30.90, changePercent: -1.23 },
  { name: 'Maruti Suzuki', symbol: 'MARUTI', price: 12550.25, change: -180.50, changePercent: -1.42 },
  { name: 'Axis Bank', symbol: 'AXISBANK', price: 1050.70, change: -12.45, changePercent: -1.17 },
];

const StockItem = ({ stock, positive }: { stock: Stock, positive: boolean }) => (
  <li className="flex items-center justify-between p-3 rounded-lg transition-colors hover:bg-muted/50">
    <div className="flex items-center gap-4">
      <div className={cn("p-2 rounded-full", positive ? 'bg-green-100 dark:bg-green-900/50' : 'bg-red-100 dark:bg-red-900/50')}>
        {positive ? <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" /> : <TrendingDown className="h-5 w-5 text-red-600 dark:text-red-400" />}
      </div>
      <div>
        <p className="font-semibold text-card-foreground">{stock.name}</p>
        <p className="text-sm text-muted-foreground">{stock.symbol}</p>
      </div>
    </div>
    <div className="text-right">
      <p className="font-semibold text-card-foreground">₹{stock.price.toFixed(2)}</p>
      <p className={cn('text-sm', positive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400')}>
        {stock.change > 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
      </p>
    </div>
  </li>
);

export default function TrendingStocks() {
  const [positiveStocks, setPositiveStocks] = useState(initialPositiveStocks);
  const [negativeStocks, setNegativeStocks] = useState(initialNegativeStocks);
  const plugin = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true, stopOnMouseEnter: true })
  );

  useEffect(() => {
    const interval = setInterval(() => {
      const updateStock = (stock: Stock) => {
        const priceChange = (Math.random() - 0.49) * (stock.price * 0.005);
        const newPrice = stock.price + priceChange;
        const newChange = stock.change + priceChange;
        const newChangePercent = (newChange / (newPrice - newChange)) * 100;
        return { ...stock, price: newPrice, change: newChange, changePercent: newChangePercent };
      };
      
      setPositiveStocks(prevStocks => prevStocks.map(updateStock));
      setNegativeStocks(prevStocks => prevStocks.map(updateStock));
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, []);


  return (
    <section id="trending-stocks" className="w-full section-padding bg-secondary">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Live Market Movers
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Stay ahead with real-time insights on the most significant market movements.
          </p>
        </div>
        <div className="mt-16">
          <Carousel
            plugins={[plugin.current]}
            className="w-full"
            opts={{
              align: 'start',
              loop: true,
            }}
          >
            <CarouselContent>
              <CarouselItem className="md:basis-1/2">
                <Card className="shadow-lg h-full">
                  <CardHeader>
                    <CardTitle>Top Gainers</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {positiveStocks.map(stock => <StockItem key={stock.symbol} stock={stock} positive={true} />)}
                    </ul>
                  </CardContent>
                </Card>
              </CarouselItem>
              <CarouselItem className="md:basis-1/2">
                <Card className="shadow-lg h-full">
                  <CardHeader>
                    <CardTitle>Top Losers</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {negativeStocks.map(stock => <StockItem key={stock.symbol} stock={stock} positive={false} />)}
                    </ul>
                  </CardContent>
                </Card>
              </CarouselItem>
            </CarouselContent>
            <CarouselPrevious className="absolute left-[-50px] top-1/2 -translate-y-1/2 fill-black dark:fill-white" />
            <CarouselNext className="absolute right-[-50px] top-1/2 -translate-y-1/2 fill-black dark:fill-white" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
