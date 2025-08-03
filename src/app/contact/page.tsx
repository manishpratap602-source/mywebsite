import { Mail, Phone, MapPin } from 'lucide-react';
import { ContactForm } from './contact-form';

export const metadata = {
    title: 'Contact Us | Stock Bazaar Insights',
    description: 'Get in touch with Stock Bazaar for expert financial advice. We are here to help you with your investment journey.',
};

export default function ContactPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto max-w-7xl section-padding">
        <div className="grid grid-cols-1 gap-x-8 gap-y-20 lg:grid-cols-2">
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">Get in Touch</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              We're here to help you navigate your financial future. Whether you have a question about our services, pricing, or anything else, our team is ready to answer all your questions.
            </p>
            <dl className="mt-10 space-y-4 text-base text-muted-foreground">
              <div className="flex gap-3">
                <dt className="flex-none">
                  <span className="sr-only">Address</span>
                  <MapPin className="h-6 w-6 text-primary" aria-hidden="true" />
                </dt>
                <dd>123 Market Street, Suite 450<br />Financial District, Mumbai, 400001</dd>
              </div>
              <div className="flex gap-3">
                <dt className="flex-none">
                  <span className="sr-only">Telephone</span>
                  <Phone className="h-6 w-6 text-primary" aria-hidden="true" />
                </dt>
                <dd><a className="hover:text-primary" href="tel:+91 (123) 456-7890">+91 (123) 456-7890</a></dd>
              </div>
              <div className="flex gap-3">
                <dt className="flex-none">
                  <span className="sr-only">Email</span>
                  <Mail className="h-6 w-6 text-primary" aria-hidden="true" />
                </dt>
                <dd><a className="hover:text-primary" href="mailto:hello@stockbazaar.com">hello@stockbazaar.com</a></dd>
              </div>
            </dl>
          </div>
          <div className="rounded-lg bg-card p-8 shadow-xl">
             <h2 className="text-2xl font-bold tracking-tight text-card-foreground">Send us a message</h2>
             <p className="mt-2 text-muted-foreground">We typically respond within 24 hours.</p>
             <div className="mt-8">
                <ContactForm />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
