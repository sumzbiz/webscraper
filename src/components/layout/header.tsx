
'use client';

import { Shield } from 'lucide-react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { ThemeToggle } from '@/components/theme-toggle';

export function Header() {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="relative flex h-3 w-3">
            <div className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75"></div>
            <div className="relative inline-flex h-3 w-3 rounded-full bg-success"></div>
          </div>
          <span className="text-sm text-muted-foreground">System Healthy</span>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
