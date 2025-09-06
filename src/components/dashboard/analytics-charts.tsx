
'use client';
import { Bar, BarChart, CartesianGrid, XAxis, LabelList, Pie, PieChart, Cell, YAxis } from 'recharts';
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
  ChartLegend,
  ChartLegendContent
} from '@/components/ui/chart';
import type { Severity } from '@/types';
import { useVulnerabilities } from '@/contexts/vulnerability-context';

const severityOrder: Severity[] = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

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

export function AnalyticsCharts() {
  const { vulnerabilities } = useVulnerabilities();
  
  const severityData = severityOrder.map((severity) => ({
    name: severity,
    total: vulnerabilities.filter((v) => v.severity === severity).length,
  }));

  const sourceData = vulnerabilities
    .reduce((acc, v) => {
      const existing = acc.find((item) => item.name === v.source);
      if (existing) {
        existing.total++;
      } else {
        acc.push({ name: v.source, total: 1 });
      }
      return acc;
    }, [] as { name: string; total: number }[])
    .sort((a, b) => b.total - a.total);

  const chartConfig = {
    total: {
      label: 'Total',
    },
    ...sourceData.reduce((acc, s, i) => ({
        ...acc,
        [s.name]: {
          label: s.name,
          color: `hsl(var(--chart-${(i % 5) + 1}))`,
        },
      }), {}),
  };

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card className="bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Severity Trends</CardTitle>
          <CardDescription>Alerts by severity level</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{}} className="h-64 w-full">
            <BarChart data={severityData} layout="vertical" margin={{ left: 10, right: 40 }}>
              <CartesianGrid horizontal={false} />
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} width={80} />
              <Bar dataKey="total" radius={4}>
                <LabelList dataKey="total" position="right" offset={8} className="fill-foreground font-bold" />
                {severityData.map((entry) => (
                  <Cell key={`cell-${entry.name}`} fill={getSeverityFill(entry.name as Severity)} />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card className="bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Top Sources</CardTitle>
          <CardDescription>Alerts by reporting source</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center">
          <ChartContainer config={chartConfig} className="h-64 w-full">
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie data={sourceData} dataKey="total" nameKey="name" innerRadius={60}>
                 {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={chartConfig[entry.name as keyof typeof chartConfig]?.color || `hsl(var(--chart-${(index % 5) + 1}))`} />
                  ))}
              </Pie>
              <ChartLegend content={<ChartLegendContent nameKey="name" />} />
            </PieChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
