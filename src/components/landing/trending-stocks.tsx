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
import { TrendingUp, TrendingDown, CircleDollarSign, Coins } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

type Asset = {
  name: string;
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  type: 'Stock' | 'Forex' | 'Crypto' | 'Commodity';
};

const initialAssets: Asset[] = [
  { name: 'Reliance Industries', symbol: 'RELIANCE', price: 2950.75, change: 45.50, changePercent: 1.57, type: 'Stock' },
  { name: 'Gold/USD', symbol: 'XAU/USD', price: 2325.50, change: -12.30, changePercent: -0.53, type: 'Commodity' },
  { name: 'Bitcoin/USD', symbol: 'BTC/USD', price: 67500.00, change: 1250.00, changePercent: 1.89, type: 'Crypto' },
  { name: 'Tata Consultancy', symbol: 'TCS', price: 3890.10, change: 62.30, changePercent: 1.63, type: 'Stock' },
  { name: 'EUR/USD', symbol: 'EUR/USD', price: 1.0850, change: 0.0035, changePercent: 0.32, type: 'Forex' },
  { name: 'HDFC Bank', symbol: 'HDFCBANK', price: 1530.45, change: 22.15, changePercent: 1.47, type: 'Stock' },
  { name: 'Ethereum/USD', symbol: 'ETH/USD', price: 3500.00, change: -50.20, changePercent: -1.41, type: 'Crypto' },
  { name: 'GBP/USD', symbol: 'GBP/USD', price: 1.2780, change: -0.0015, changePercent: -0.12, type: 'Forex' },
  { name: 'Infosys', symbol: 'INFY', price: 1655.20, change: 25.80, changePercent: 1.58, type: 'Stock' },
  { name: 'USD/JPY', symbol: 'USD/JPY', price: 157.25, change: 0.50, changePercent: 0.32, type: 'Forex' },
  { name: 'ICICI Bank', symbol: 'ICICIBANK', price: 1105.90, change: 18.25, changePercent: 1.68, type: 'Stock' },
  { name: 'Solana/USD', symbol: 'SOL/USD', price: 165.70, change: 5.80, changePercent: 3.62, type: 'Crypto' },
];


const AssetCard = ({ asset }: { asset: Asset }) => {
    const positive = asset.changePercent >= 0;
    const priceFormatted = asset.type === 'Forex' ? asset.price.toFixed(4) : asset.price.toFixed(2);
    
    const getIcon = () => {
        switch(asset.type) {
            case 'Forex':
            case 'Commodity':
                return <CircleDollarSign className={cn("h-6 w-6", positive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400')} />;
            case 'Crypto':
                return <Coins className={cn("h-6 w-6", positive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400')} />;
            case 'Stock':
            default:
                return positive ? <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" /> : <TrendingDown className="h-6 w-6 text-red-600 dark:text-red-400" />;
        }
    }
    
    const getCurrencySymbol = () => {
        switch(asset.type) {
            case 'Stock':
                return '₹';
            case 'Crypto':
            case 'Commodity':
            case 'Forex':
            default:
                return '$';
        }
    }


    return (
        <Card className="shadow-lg h-full">
            <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                     <div className={cn("p-2 rounded-full", positive ? 'bg-green-100 dark:bg-green-900/50' : 'bg-red-100 dark:bg-red-900/50')}>
                        {getIcon()}
                    </div>
                    <div>
                        <p className="font-bold text-card-foreground">{asset.symbol}</p>
                        <p className="text-xs text-muted-foreground truncate max-w-[120px]">{asset.name}</p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="font-semibold text-card-foreground">{getCurrencySymbol()}{priceFormatted}</p>
                    <p className={cn('text-sm', positive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400')}>
                        {asset.change > 0 ? '+' : ''}{asset.change.toFixed(2)} ({asset.changePercent.toFixed(2)}%)
                    </p>
                </div>
            </CardContent>
        </Card>
    )
};

export default function TrendingStocks() {
  const [assets, setAssets] = useState(initialAssets);
  const plugin = useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true, stopOnMouseEnter: true })
  );

  useEffect(() => {
    const interval = setInterval(() => {
      const updateAsset = (asset: Asset) => {
        const volatility = asset.type === 'Crypto' ? 0.02 : (asset.type === 'Forex' ? 0.001 : 0.005);
        const priceChange = (Math.random() - 0.49) * (asset.price * volatility);
        const newPrice = asset.price + priceChange;
        const newChange = asset.change + priceChange;
        const newChangePercent = (newChange / (newPrice - newChange)) * 100;
        return { ...asset, price: newPrice, change: newChange, changePercent: newChangePercent };
      };
      
      setAssets(prevAssets => prevAssets.map(updateAsset).sort(() => Math.random() - 0.5));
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
            Stay ahead with real-time insights on the most significant market movements across stocks, forex, and crypto.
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
              {assets.map((asset) => (
                <CarouselItem key={asset.symbol} className="basis-full md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                    <div className="p-1">
                        <AssetCard asset={asset} />
                    </div>
                </CarouselItem>
              ))}
            </CarouselContent>
             <CarouselPrevious className="absolute left-[-50px] top-1/2 -translate-y-1/2 fill-black dark:fill-white" />
            <CarouselNext className="absolute right-[-50px] top-1/2 -translate-y-1/2 fill-black dark:fill-white" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
