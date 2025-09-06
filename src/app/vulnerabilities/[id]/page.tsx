
'use client';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import { useVulnerabilities } from '@/contexts/vulnerability-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { runRemediateVulnerability } from '@/app/actions';
import type { RemediateVulnerabilityOutput } from '@/ai/flows/remediate-vulnerability';
import { Loader2, Calendar, CheckCircle, Wand2, ShieldCheck, Lightbulb, LifeBuoy } from 'lucide-react';
import { format } from 'date-fns';
import { TypewriterEffect } from '@/components/typewriter-effect';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Separator } from '@/components/ui/separator';

type RemediationState = {
  loading: boolean;
  data: RemediateVulnerabilityOutput | null;
  error: string | null;
};

const getSeverityClass = (severity: string) => {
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


export default function VulnerabilityDetailsPage() {
  const { id } = useParams();
  const { vulnerabilities } = useVulnerabilities();
  const [remediation, setRemediation] = useState<RemediationState>({
    loading: false,
    data: null,
    error: null,
  });

  const vulnerability = vulnerabilities.find((v) => v.id === id);

  if (!vulnerability) {
    return (
      <div className="flex items-center justify-center h-full">
        <Card>
          <CardHeader>
            <CardTitle>Vulnerability not found</CardTitle>
            <CardDescription>The requested vulnerability could not be found.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  const handleGetGuidance = async () => {
    setRemediation({ loading: true, data: null, error: null });
    try {
      const response = await runRemediateVulnerability({
        vulnerabilityName: vulnerability.title,
        vulnerabilityDescription: vulnerability.description,
      });
      if (response) {
        setRemediation({ loading: false, data: response, error: null });
      } else {
        throw new Error('No response from AI');
      }
    } catch (e: any) {
      setRemediation({ loading: false, data: null, error: e.message || 'An unknown error occurred.' });
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          <TypewriterEffect text={vulnerability.title} />
        </h1>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-2xl">{vulnerability.title}</CardTitle>
            <CardDescription>
              Detected at {vulnerability.source}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                   <span className="font-semibold text-foreground">Severity:</span>
                   <Badge className={getSeverityClass(vulnerability.severity)}>{vulnerability.severity}</Badge>
                </div>
                <div className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    {format(new Date(vulnerability.timestamp), 'yyyy-MM-dd')}
                </div>
                 <div className="flex items-center gap-1.5">
                    <CheckCircle className="h-4 w-4" />
                    {vulnerability.status}
                </div>
             </div>
            <p>
                {vulnerability.description}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>AI-Powered Remediation</CardTitle>
            <CardDescription>Get AI-generated guidance to fix this vulnerability.</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="remediation">
                    <AccordionTrigger>
                        <span className="flex items-center gap-2"><Wand2 className="h-4 w-4" />Remediation Advice</span>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-4 pt-4">
                        {remediation.loading && (
                          <div className="flex items-center justify-center">
                             <Loader2 className="h-8 w-8 animate-spin text-primary" />
                          </div>
                        )}
                         {remediation.error && (
                            <Alert variant="destructive">
                                <AlertTitle>Error</AlertTitle>
                                <AlertDescription>{remediation.error}</AlertDescription>
                            </Alert>
                        )}
                        {remediation.data && (
                             <div className="space-y-6">
                                <div>
                                  <h3 className="font-semibold flex items-center gap-2 mb-2"><Lightbulb className="h-5 w-5 text-yellow-400" />Explanation</h3>
                                  <p className="text-sm text-muted-foreground">{remediation.data.explanation}</p>
                                </div>
                                <Separator />
                                <div>
                                  <h3 className="font-semibold flex items-center gap-2 mb-2"><ShieldCheck className="h-5 w-5 text-green-500" />Suggestions</h3>
                                  <div className="text-sm text-muted-foreground space-y-2" dangerouslySetInnerHTML={{ __html: remediation.data.suggestions.replace(/\n/g, '<br />') }} />
                                </div>
                            </div>
                        )}
                        {!remediation.data && !remediation.loading && (
                            <Button onClick={handleGetGuidance} className="w-full" disabled={remediation.loading}>
                                {remediation.loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <LifeBuoy className="mr-2 h-4 w-4" />}
                                Get Guidance
                            </Button>
                        )}
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
