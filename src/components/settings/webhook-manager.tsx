'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Trash2, PlusCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';


type Webhook = {
  id: number;
  url: string;
  enabled: boolean;
};

const initialWebhooks: Webhook[] = [
  { id: 1, url: 'https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX', enabled: true },
  { id: 2, url: 'https://discord.com/api/webhooks/000000000000000000/XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX', enabled: false },
];

export function WebhookManager() {
  const [webhooks, setWebhooks] = useState<Webhook[]>(initialWebhooks);
  const [newWebhookUrl, setNewWebhookUrl] = useState('');
  const { toast } = useToast();

  const handleAddWebhook = (e: React.FormEvent) => {
    e.preventDefault();
    if (newWebhookUrl.trim() === '') return;

    const newWebhook: Webhook = {
      id: Date.now(),
      url: newWebhookUrl,
      enabled: true,
    };
    setWebhooks([...webhooks, newWebhook]);
    setNewWebhookUrl('');
    toast({ title: 'Webhook added successfully!' });
  };
  
  const handleRemoveWebhook = (id: number) => {
    setWebhooks(webhooks.filter(wh => wh.id !== id));
    toast({ title: 'Webhook removed.', variant: 'destructive' });
  }

  const toggleWebhook = (id: number) => {
    setWebhooks(webhooks.map(wh => wh.id === id ? {...wh, enabled: !wh.enabled } : wh));
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Webhook Alerts</CardTitle>
        <CardDescription>
          Configure signed webhook notifications for real-time alerts with retry/backoff.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleAddWebhook} className="flex gap-2 mb-6">
          <Input
            placeholder="Enter new webhook URL"
            value={newWebhookUrl}
            onChange={(e) => setNewWebhookUrl(e.target.value)}
          />
          <Button type="submit">
            <PlusCircle className="mr-2 h-4 w-4" /> Add
          </Button>
        </form>
        <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>URL</TableHead>
              <TableHead className="w-[100px]">Enabled</TableHead>
              <TableHead className="w-[100px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {webhooks.map((webhook) => (
              <TableRow key={webhook.id}>
                <TableCell className="font-medium truncate max-w-xs md:max-w-md">{webhook.url}</TableCell>
                <TableCell>
                  <Switch checked={webhook.enabled} onCheckedChange={() => toggleWebhook(webhook.id)} />
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" onClick={() => handleRemoveWebhook(webhook.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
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
