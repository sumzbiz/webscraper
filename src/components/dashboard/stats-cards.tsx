
'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ShieldAlert,
  AlertTriangle,
  ShieldCheck,
  Activity,
} from 'lucide-react';
import { useVulnerabilities } from '@/contexts/vulnerability-context';

export function StatsCards() {
  const { vulnerabilities } = useVulnerabilities();

  const totalAlerts = vulnerabilities.length;
  const criticalAlerts = vulnerabilities.filter(
    (v) => v.severity === 'CRITICAL'
  ).length;
  const highAlerts = vulnerabilities.filter(
    (v) => v.severity === 'HIGH'
  ).length;
  const resolvedAlerts = vulnerabilities.filter(
    (v) => v.status === 'RESOLVED' || v.status === 'CLOSED'
  ).length;

  const stats = [
    {
      title: 'Total Alerts',
      value: totalAlerts,
      description: 'across all applications',
      icon: Activity,
      color: 'text-info',
    },
    {
      title: 'Critical Alerts',
      value: criticalAlerts,
      description: 'require immediate attention',
      icon: ShieldAlert,
      color: 'text-destructive',
    },
    {
      title: 'High Severity',
      value: highAlerts,
      description: 'active high-risk alerts',
      icon: AlertTriangle,
      color: 'text-warning',
    },
    {
      title: 'Resolved Alerts',
      value: resolvedAlerts,
      description: 'vulnerabilities fixed',
      icon: ShieldCheck,
      color: 'text-success',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card
          key={stat.title}
          className="bg-card/50 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon
              className={`h-4 w-4 text-muted-foreground ${stat.color}`}
            />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
