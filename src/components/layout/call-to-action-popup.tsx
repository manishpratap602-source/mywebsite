'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Phone, ArrowRight } from 'lucide-react';

export function CallToActionPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!sessionStorage.getItem('ctaPopupShown')) {
        setIsOpen(true);
        sessionStorage.setItem('ctaPopupShown', 'true');
      }
    }, 7000); 

    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md shadow-2xl">
        <DialogHeader>
          <div className="flex justify-center items-center mb-4">
            <div className="bg-primary/10 p-3 rounded-full">
              <Phone className="h-8 w-8 text-primary" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl font-bold text-primary">Ready to Elevate Your Trading?</DialogTitle>
          <DialogDescription className="text-center text-muted-foreground pt-2">
            Schedule a free, no-obligation demo call with one of our expert analysts. Discover how our insights can fuel your financial growth.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-4">
            <Button asChild className="w-full" size="lg">
                <Link href="/contact" onClick={() => setIsOpen(false)}>
                    Book a Free Demo
                    <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
