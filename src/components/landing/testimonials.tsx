
'use client';

import * as React from 'react';
import Autoplay from 'embla-carousel-autoplay';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Rohan Patel',
    title: 'Active Trader',
    avatar: 'https://placehold.co/100x100.png',
    avatarFallback: 'RP',
    rating: 5,
    quote:
      "Stock Bazaar's insights are top-notch. Their AI analyzer is a game-changer for my trading strategy, helping me make profitable decisions with confidence.",
  },
  {
    name: 'Priya Sharma',
    title: 'Investor',
    avatar: 'https://placehold.co/100x100.png',
    avatarFallback: 'PS',
    rating: 5,
    quote:
      'The professional plan is worth every rupee. The dedicated relationship manager is always available to help, and the recommendations are consistently solid.',
  },
  {
    name: 'Vikram Kumar',
    title: 'Swing Trader',
    avatar: 'https://placehold.co/100x100.png',
    avatarFallback: 'VK',
    rating: 5,
    quote:
      "The analysis provided is exceptional. I've been able to set realistic profit targets with a clear 1:3 risk-to-reward ratio on most of my trades. It's transformed my trading discipline.",
  },
  {
    name: 'Amit Singh',
    title: 'HNI Client',
    avatar: 'https://placehold.co/100x100.png',
    avatarFallback: 'AS',
    rating: 5,
    quote:
      'As someone with a large portfolio, their management service has been invaluable. The personalized strategies and direct access to analysts are exceptional.',
  },
  {
    name: 'Neha Desai',
    title: 'Positional Investor',
    avatar: 'https://placehold.co/100x100.png',
    avatarFallback: 'ND',
    rating: 5,
    quote:
      "Their long-term stock picks are backed by solid research. What I appreciate most is the clearly defined stop-loss and profit targets, which helps in managing risk effectively.",
  },
  {
    name: 'Sunita Rao',
    title: 'Forex Enthusiast',
    avatar: 'https://placehold.co/100x100.png',
    avatarFallback: 'SR',
    rating: 5,
    quote:
      'The forex signals are incredibly accurate. I have seen a significant improvement in my trading performance since I subscribed to their services. Highly recommended!',
  },
    {
    name: 'Rajesh Gupta',
    title: 'Options Trader',
    avatar: 'https://placehold.co/100x100.png',
    avatarFallback: 'RG',
    rating: 5,
    quote:
      'As an options trader, risk management is everything. The strategies from Stock Bazaar always come with a great risk-to-reward setup, which has helped protect my capital.',
  },
  {
    name: 'Karan Verma',
    title: 'New Investor',
    avatar: 'https://placehold.co/100x100.png',
    avatarFallback: 'KV',
    rating: 5,
    quote:
      'The Starter plan was the perfect entry point for me. The weekly newsletter is easy to understand and has given me the confidence to start investing.',
  },
    {
    name: 'Anjali Gupta',
    title: 'Derivatives Trader',
    avatar: 'https://placehold.co/100x100.png',
    avatarFallback: 'AG',
    rating: 5,
    quote:
      'The recommendations for derivatives are spot-on. The team at Stock Bazaar has a deep understanding of the market, which is reflected in their calls.',
  },
];

export default function Testimonials() {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  return (
    <section id="testimonials" className="w-full section-padding">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Trusted by Traders and Investors
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Hear what our clients have to say about their success with Stock Bazaar.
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
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="h-full shadow-lg">
                      <CardContent className="flex flex-col items-start justify-between p-6 h-full">
                        <div>
                            <div className="flex items-center mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                                ))}
                            </div>
                            <p className="text-muted-foreground italic">
                                &ldquo;{testimonial.quote}&rdquo;
                            </p>
                        </div>
                        <div className="mt-6 flex items-center gap-4">
                          <Avatar>
                            <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint="person portrait" />
                            <AvatarFallback>{testimonial.avatarFallback}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold text-card-foreground">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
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
