
'use client';
import { StatsCards } from '@/components/dashboard/stats-cards';
import { AlertTable } from '@/components/dashboard/alert-table';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { TypewriterEffect } from '@/components/typewriter-effect';
import { AnalyticsCharts } from '@/components/dashboard/analytics-charts';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            <TypewriterEffect text="Autonomous Cyber Threat Intelligence" />
          </h1>
          <p className="text-muted-foreground">
            Real-time overview of your security posture.
          </p>
        </div>
        <Link href="/tools">
          <Button className="neon-glow">Go to Scanner</Button>
        </Link>
      </div>
      <StatsCards />
      <AnalyticsCharts />
      <AlertTable />
    </div>
  );
}
