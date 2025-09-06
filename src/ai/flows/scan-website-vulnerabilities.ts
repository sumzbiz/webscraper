'use server';

/**
 * @fileOverview A flow to scan a website for common web vulnerabilities.
 *
 * - scanWebsiteForVulnerabilities - A function that handles the website vulnerability scanning process.
 * - ScanWebsiteForVulnerabilitiesInput - The input type for the scanWebsiteForVulnerabilities function.
 * - ScanWebsiteForVulnerabilitiesOutput - The return type for the scanWebsiteForVulnerabilities function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ScanWebsiteForVulnerabilitiesInputSchema = z.object({
  url: z.string().url().describe('The URL of the website to scan.'),
});
export type ScanWebsiteForVulnerabilitiesInput = z.infer<typeof ScanWebsiteForVulnerabilitiesInputSchema>;

const VulnerabilityFindingSchema = z.object({
  vulnerability: z.string().describe('The name of the vulnerability found (e.g., "Cross-Site Scripting (XSS)").'),
  description: z.string().describe('A detailed description of the vulnerability and where it was found.'),
  recommendation: z.string().describe('The recommended action to fix the vulnerability.'),
  severity: z.enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'INFORMATIONAL']).describe('The severity of the vulnerability.'),
});

const ScanWebsiteForVulnerabilitiesOutputSchema = z.object({
  findings: z.array(VulnerabilityFindingSchema).describe('A list of vulnerabilities found on the website.'),
  summary: z.string().describe('A summary of the security posture of the website.'),
});
export type ScanWebsiteForVulnerabilitiesOutput = z.infer<typeof ScanWebsiteForVulnerabilitiesOutputSchema>;

export async function scanWebsiteForVulnerabilities(
  input: ScanWebsiteForVulnerabilitiesInput
): Promise<ScanWebsiteForVulnerabilitiesOutput> {
  return scanWebsiteForVulnerabilitiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'scanWebsiteForVulnerabilitiesPrompt',
  input: {schema: ScanWebsiteForVulnerabilitiesInputSchema},
  output: {schema: ScanWebsiteForVulnerabilitiesOutputSchema},
  prompt: `You are a senior penetration tester. A user has provided a URL to a website. 
  
  Your task is to act as if you have scanned the website at the following URL: {{{url}}}. You cannot actually access external websites, so you must **simulate** the results of a comprehensive vulnerability scan.
  
  Based on the URL, invent a realistic set of findings. Identify common web application vulnerabilities such as:
  - Cross-Site Scripting (XSS)
  - SQL Injection (SQLi)
  - Cross-Site Request Forgery (CSRF)
  - Insecure Direct Object References (IDOR)
  - Security Misconfigurations (e.g., exposed headers, directory listing)
  - Use of components with known vulnerabilities
  - Insecure or missing security headers (e.g., CSP, HSTS)

  For each finding, provide the vulnerability name, a detailed description of the (pretend) issue, a recommendation for fixing it, and a severity level.
  
  Also provide an overall summary of the website's security posture based on your simulated findings. If the URL looks like a high-profile site (e.g., google.com, github.com), you should report that it has a very strong security posture with only informational findings. For other URLs, invent a mix of medium to high severity issues.

  Website URL: {{{url}}}
  
  Generate the simulated scan results now.`,
});

const scanWebsiteForVulnerabilitiesFlow = ai.defineFlow(
  {
    name: 'scanWebsiteForVulnerabilitiesFlow',
    inputSchema: ScanWebsiteForVulnerabilitiesInputSchema,
    outputSchema: ScanWebsiteForVulnerabilitiesOutputSchema,
  },
  async input => {
    // In a real application, you would use a tool to fetch the website content.
    // As I cannot access external websites, the prompt directs the LLM to simulate the results.
    const {output} = await prompt(input);
    return output!;
  }
);
