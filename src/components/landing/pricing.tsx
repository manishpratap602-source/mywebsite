import Link from 'next/link';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const plans = [
  {
    title: 'Starter',
    price: '30,000',
    currency: '₹',
    frequency: '/month',
    description: 'Ideal for beginners looking to get started in the market.',
    features: [
      'Weekly market newsletter',
      '5 stock recommendations',
      'Basic forex signals',
      'Email support',
      'Minimum investment 50,000',
    ],
    cta: 'Choose Plan',
    popular: false,
  },
  {
    title: 'Professional',
    price: '50,000',
    currency: '₹',
    frequency: '/month',
    description: 'For active traders who need comprehensive insights.',
    features: [
      'Everything in Starter',
      '20 stock & derivatives recommendations',
      'Advanced forex signals',
      'Dedicated relationship manager',
      'Access to AI analyzer tool',
      'Minimum investment 4,00,000',
    ],
    cta: 'Choose Plan',
    popular: true,
  },
  {
    title: 'Portfolio Management',
    price: '70,000',
    currency: '₹',
    frequency: '/month',
    description: 'Tailored solutions for high-net-worth individuals and institutions.',
    features: [
      'Everything in Professional',
      'Customized portfolio management',
      'Direct line to analysts',
      'On-demand research reports',
      'Personalized strategies',
      'Minimum investment 10,00,000',
    ],
    cta: 'Contact Us',
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="w-full section-padding">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Transparent Pricing for Every Trader
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Choose the plan that aligns with your trading style and financial ambitions.
          </p>
        </div>
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <Card key={plan.title} className={cn('flex flex-col shadow-lg', plan.popular && 'border-primary ring-2 ring-primary')}>
              {plan.popular && (
                <Badge variant="default" className="absolute -top-3 right-4">Most Popular</Badge>
              )}
              <CardHeader>
                <CardTitle>{plan.title}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className="pt-4">
                    <span className="text-4xl font-bold">{plan.currency}{plan.price}</span>
                    <span className="text-muted-foreground">{plan.frequency}</span>
                    {plan.price !== 'Custom' && (
                        <p className="text-xs text-muted-foreground mt-1">+18% GST applicable</p>
                    )}
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="h-5 w-5 text-green-500" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full" variant={plan.popular ? 'default' : 'outline'}>
                  <Link href="/contact">{plan.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
