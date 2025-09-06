'use server';
import {
  scanWebsiteForVulnerabilities,
  type ScanWebsiteForVulnerabilitiesInput,
} from '@/ai/flows/scan-website-vulnerabilities';
import {
  remediateVulnerability,
  type RemediateVulnerabilityInput,
} from '@/ai/flows/remediate-vulnerability';

export async function runScanWebsiteForVulnerabilities(
  input: ScanWebsiteForVulnerabilitiesInput
) {
    return await scanWebsiteForVulnerabilities(input);
}

export async function runRemediateVulnerability(
  input: RemediateVulnerabilityInput
) {
    return await remediateVulnerability(input);
}
