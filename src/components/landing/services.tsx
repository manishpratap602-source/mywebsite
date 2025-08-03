import { TrendingUp, Globe, Bot, ShieldCheck } from 'lucide-react';

const services = [
  {
    icon: <TrendingUp className="h-10 w-10 text-primary" />,
    title: 'Expert Stock Advisory',
    description: 'Get tailored advice and in-depth analysis on stocks to maximize your investment potential and achieve your financial goals.',
  },
  {
    icon: <Globe className="h-10 w-10 text-primary" />,
    title: 'Global Forex Insights',
    description: 'Navigate the complexities of the forex market with our expert insights, timely updates, and strategic trading signals.',
  },
  {
    icon: <Bot className="h-10 w-10 text-primary" />,
    title: 'AI-Powered Tools',
    description: 'Leverage our cutting-edge AI tools, like the Candlestick Analyzer, to gain a competitive edge and make smarter, data-driven decisions.',
  },
    {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'Portfolio Management',
    description: 'Comprehensive management of your investment portfolio to ensure diversification, risk management, and long-term growth.',
  },
];

export default function Services() {
  return (
    <section id="services" className="w-full bg-secondary section-padding">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Our Commitment to Your Success
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We provide a comprehensive suite of services designed to empower your financial journey.
          </p>
        </div>
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div key={service.title} className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow-md transition-transform duration-300 hover:-translate-y-2">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="mt-2 text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
