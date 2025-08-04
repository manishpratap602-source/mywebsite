import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Target, ShieldOff, TrendingUp, Ratio } from 'lucide-react';

const tradeData = {
  stock: 'NIFTYBEES',
  entry: 245.50,
  target: 265.00,
  stopLoss: 238.00,
  potentialProfit: 19.50,
  potentialLoss: 7.50,
  riskRewardRatio: '1:2.6',
};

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

        <Card className="shadow-2xl overflow-hidden bg-card">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8">
              <CardHeader className="p-0 mb-6">
                <div className="flex justify-between items-start">
                    <div>
                        <Badge variant="secondary">Equity Analysis</Badge>
                        <CardTitle className="mt-2 text-3xl font-bold">
                            {tradeData.stock}
                        </CardTitle>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-muted-foreground">Risk/Reward Ratio</p>
                        <p className="text-2xl font-bold text-primary">{tradeData.riskRewardRatio}</p>
                    </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-2">
                   <Metric
                      icon={<TrendingUp className="h-5 w-5 text-green-500" />}
                      label="Entry Price"
                      value={`₹${tradeData.entry.toFixed(2)}`}
                    />
                    <Metric
                      icon={<Target className="h-5 w-5 text-green-500" />}
                      label="Profit Target"
                      value={`₹${tradeData.target.toFixed(2)}`}
                      colorClass="text-green-600 dark:text-green-400"
                    />
                    <Metric
                      icon={<ShieldOff className="h-5 w-5 text-red-500" />}
                      label="Stop-Loss"
                      value={`₹${tradeData.stopLoss.toFixed(2)}`}
                      colorClass="text-red-600 dark:text-red-400"
                    />
                </div>
                
                <div className="mt-8">
                    <p className="text-sm text-muted-foreground mb-2">Potential Outcome</p>
                    <div className="relative h-6 w-full bg-red-200 dark:bg-red-900/50 rounded-full overflow-hidden">
                        <div 
                            className="absolute left-0 top-0 h-full bg-green-200 dark:bg-green-900/50" 
                            style={{ width: `${(tradeData.potentialProfit / (tradeData.potentialProfit + tradeData.potentialLoss)) * 100}%` }}>
                        </div>
                    </div>
                    <div className="flex justify-between mt-2 text-sm">
                        <span className="font-semibold text-green-600 dark:text-green-400">Profit: +₹{tradeData.potentialProfit.toFixed(2)}</span>
                        <span className="font-semibold text-red-600 dark:text-red-400">Loss: -₹{tradeData.potentialLoss.toFixed(2)}</span>
                    </div>
                </div>

              </CardContent>
            </div>
            <div className="relative min-h-[300px] lg:min-h-full">
              <Image 
                src="https://placehold.co/600x400.png" 
                alt="Stock Chart" 
                layout="fill"
                objectFit="cover"
                data-ai-hint="stock chart"
                className="opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent lg:bg-gradient-to-r"></div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
