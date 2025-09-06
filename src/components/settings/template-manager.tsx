'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { CheckCircle, XCircle, Edit, ShieldCheck } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

type TemplateStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
type Template = {
    id: string;
    source: string;
    status: TemplateStatus;
    version: number;
    lastUpdated: string;
}

const initialTemplates: Template[] = [
    { id: 'TPL-001', source: 'HackerOne', status: 'APPROVED', version: 3, lastUpdated: '2024-07-20T10:00:00Z'},
    { id: 'TPL-002', source: 'Bugcrowd', status: 'APPROVED', version: 2, lastUpdated: '2024-06-15T11:00:00Z'},
    { id: 'TPL-003', source: 'Snyk', status: 'PENDING', version: 1, lastUpdated: '2024-07-21T14:30:00Z'},
    { id: 'TPL-004', source: 'Dependabot', status: 'REJECTED', version: 1, lastUpdated: '2024-07-19T09:00:00Z'},
]

const getStatusBadge = (status: TemplateStatus) => {
    switch (status) {
        case 'APPROVED': return <Badge variant="outline" className="border-success text-success"><ShieldCheck className="mr-1 h-3 w-3" />Approved</Badge>
        case 'PENDING': return <Badge variant="outline" className="border-info text-info">Pending</Badge>
        case 'REJECTED': return <Badge variant="destructive">Rejected</Badge>
    }
}

function TemplateLastUpdated({ date }: { date: string }) {
  const [formattedDate, setFormattedDate] = useState('');

  useEffect(() => {
    setFormattedDate(formatDistanceToNow(new Date(date), { addSuffix: true }));
  }, [date]);

  return <>{formattedDate}</>;
}


export function TemplateManager() {
  const [templates, setTemplates] = useState<Template[]>(initialTemplates);
  
  const handleApprove = (id: string) => {
    setTemplates(templates.map(t => t.id === id ? {...t, status: 'APPROVED'} : t));
  }

  const handleReject = (id: string) => {
    setTemplates(templates.map(t => t.id === id ? {...t, status: 'REJECTED'} : t));
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Template Management</CardTitle>
        <CardDescription>
          Admins can approve or update parsing templates for different vulnerability sources.
        </CardDescription>
      </CardHeader>
      <CardContent>
       <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Source</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Version</TableHead>
              <TableHead>Last Updated</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {templates.map((template) => (
              <TableRow key={template.id}>
                <TableCell className="font-medium">{template.source}</TableCell>
                <TableCell>{getStatusBadge(template.status)}</TableCell>
                <TableCell>{`v${template.version}`}</TableCell>
                <TableCell><TemplateLastUpdated date={template.lastUpdated} /></TableCell>
                <TableCell className="text-right">
                    {template.status === 'PENDING' && (
                        <>
                         <Button variant="ghost" size="icon" onClick={() => handleApprove(template.id)}>
                            <CheckCircle className="h-4 w-4 text-success" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleReject(template.id)}>
                            <XCircle className="h-4 w-4 text-destructive" />
                        </Button>
                        </>
                    )}
                    <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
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
