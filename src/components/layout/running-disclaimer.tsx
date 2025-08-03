// src/components/layout/running-disclaimer.tsx

import React from 'react';

const DisclaimerText = () => (
  <p className="text-sm text-muted-foreground px-4">
    <strong>Disclaimer:</strong> Investment in the stock market is subject to market risks. Read all scheme related documents carefully before investing. Past performance is not indicative of future returns. Stock Bazaar is not a SEBI registered advisor. The content on this website is for educational purposes only and should not be construed as financial advice.
  </p>
);

export function RunningDisclaimer() {
  return (
    <div className="bg-muted/50 border-t border-b border-border overflow-hidden py-2">
      <div className="w-full flex">
        <div className="animate-marquee whitespace-nowrap flex">
          <DisclaimerText />
          <DisclaimerText />
          <DisclaimerText />
          <DisclaimerText />
        </div>
        <div className="animate-marquee whitespace-nowrap flex" aria-hidden="true">
          <DisclaimerText />
          <DisclaimerText />
          <DisclaimerText />
          <DisclaimerText />
        </div>
      </div>
    </div>
  );
}
