import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { WebhookManager } from '@/components/settings/webhook-manager';
import { TemplateManager } from '@/components/settings/template-manager';
import { TypewriterEffect } from '@/components/typewriter-effect';

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          <TypewriterEffect text="Settings" />
        </h1>
        <p className="text-muted-foreground">
          Manage your VulnAlert configuration.
        </p>
      </div>

      <Tabs defaultValue="webhooks" className="w-full">
        <TabsList className="grid w-full grid-cols-1 md:grid-cols-2">
          <TabsTrigger value="webhooks">Webhook Alerts</TabsTrigger>
          <TabsTrigger value="templates">Template Management</TabsTrigger>
        </TabsList>
        <TabsContent value="webhooks">
          <WebhookManager />
        </TabsContent>
        <TabsContent value="templates">
          <TemplateManager />
        </TabsContent>
      </Tabs>
    </div>
  );
}
