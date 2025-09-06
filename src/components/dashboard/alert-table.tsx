
'use client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Severity } from '@/types';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useVulnerabilities } from '@/contexts/vulnerability-context';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';

const getSeverityClass = (severity: Severity) => {
  switch (severity) {
    case 'CRITICAL':
      return 'bg-destructive border-destructive text-destructive-foreground';
    case 'HIGH':
      return 'bg-orange-500/80 border-orange-500 text-white';
    case 'MEDIUM':
      return 'bg-yellow-500/80 border-yellow-500 text-black';
    case 'LOW':
      return 'bg-blue-500/80 border-blue-500 text-white';
    default:
      return 'bg-gray-500/80 border-gray-500 text-white';
  }
};

export function AlertTable() {
  const { vulnerabilities } = useVulnerabilities();

  return (
    <Card className="bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle>Recent Alerts</CardTitle>
        <CardDescription>
          A list of the most recent vulnerabilities detected.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vulnerability</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vulnerabilities.map((vuln) => (
                <TableRow
                  key={vuln.id}
                  className={cn({
                    'critical-alert-row': vuln.severity === 'CRITICAL',
                  })}
                >
                  <TableCell className="font-medium">
                    <div>{vuln.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {vuln.source}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn('font-semibold', getSeverityClass(vuln.severity))}
                    >
                      {vuln.severity}
                    </Badge>
                  </TableCell>
                  <TableCell>{vuln.status}</TableCell>
                  <TableCell className="text-right">
                    <Button asChild variant="ghost" size="icon">
                      <Link href={`/vulnerabilities/${vuln.id}`}>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
