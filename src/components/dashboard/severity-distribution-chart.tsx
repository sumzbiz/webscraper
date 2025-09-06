
'use client';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import type { Severity } from '@/types';
import { useVulnerabilities } from '@/contexts/vulnerability-context';

const severityOrder: Severity[] = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];

const getSeverityFill = (severity: Severity) => {
  switch (severity) {
    case 'CRITICAL':
      return 'hsl(var(--destructive))';
    case 'HIGH':
      return 'hsl(var(--warning))';
    case 'MEDIUM':
      return 'hsl(var(--info))';
    case 'LOW':
      return 'hsl(var(--success))';
    default:
      return 'hsl(var(--muted))';
  }
};

export function SeverityDistributionChart() {
  const { vulnerabilities } = useVulnerabilities();

  const chartData = severityOrder.map((severity) => ({
    name: severity.slice(0, 3),
    total: vulnerabilities.filter((v) => v.severity === severity).length,
    fill: getSeverityFill(severity),
  }));

  const chartConfig = {
    total: {
      label: 'Total',
    },
    ...chartData.reduce((acc, s) => {
      acc[s.name] = {
        label: s.name,
        color: s.fill,
      };
      return acc;
    }, {} as any),
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Severity Distribution</CardTitle>
        <CardDescription>A breakdown of alerts by severity.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-64 w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="name"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar dataKey="total" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
