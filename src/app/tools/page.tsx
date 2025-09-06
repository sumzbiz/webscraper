import { VulnerabilityScanner } from '@/components/tools/vulnerability-scanner';
import { TypewriterEffect } from '@/components/typewriter-effect';

export default function ToolsPage() {
  return (
    <div className="flex flex-col gap-8">
       <div>
        <h1 className="text-3xl font-bold tracking-tight">
          <TypewriterEffect text="AI Security Tools" />
        </h1>
        <p className="text-muted-foreground">
          Leverage GenAI to analyze and manage vulnerabilities.
        </p>
      </div>
      <VulnerabilityScanner />
    </div>
  );
}
