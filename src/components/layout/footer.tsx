import Link from 'next/link';
import { CandlestickChart, Twitter, Linkedin, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <CandlestickChart className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold">Stock Bazaar</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Your expert partner in navigating the stock and forex markets.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Facebook className="h-5 w-5" />
              </Link>
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold tracking-wider uppercase">Services</h3>
                <ul className="mt-4 space-y-2">
                  <li><Link href="#services" className="text-sm text-muted-foreground hover:text-primary">Stock Advisory</Link></li>
                  <li><Link href="#services" className="text-sm text-muted-foreground hover:text-primary">Forex Advisory</Link></li>
                  <li><Link href="#services" className="text-sm text-muted-foreground hover:text-primary">Portfolio Management</Link></li>
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold tracking-wider uppercase">Company</h3>
                <ul className="mt-4 space-y-2">
                  <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary">About</Link></li>
                  <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary">Contact</Link></li>
                  <li><Link href="#pricing" className="text-sm text-muted-foreground hover:text-primary">Pricing</Link></li>
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold tracking-wider uppercase">Legal</h3>
                <ul className="mt-4 space-y-2">
                  <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
                  <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</Link></li>
                </ul>
              </div>
               <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold tracking-wider uppercase">Admin</h3>
                <ul className="mt-4 space-y-2">
                  <li><Link href="/admin" className="text-sm text-muted-foreground hover:text-primary">Admin Panel</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-8">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Stock Bazaar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
