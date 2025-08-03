import { getLeads } from '@/app/contact/actions';
import { LeadsClient } from './leads-client';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Panel | Stock Bazaar',
  description: 'Manage and download collected leads.',
};

export default async function AdminPage() {
  const leads = await getLeads();

  return (
    <div className="bg-background">
      <div className="container mx-auto max-w-7xl section-padding">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">Admin Panel</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            View and download leads collected from the AI Analyzer.
          </p>
          <p className="mt-1 text-sm text-amber-600 dark:text-amber-500">
            Note: Leads are stored in-memory for demonstration purposes and will be cleared on server restart.
          </p>
        </div>
        
        <LeadsClient initialLeads={leads} />
      </div>
    </div>
  );
}
