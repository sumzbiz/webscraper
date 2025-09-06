import { config } from 'dotenv';
config();

import '@/ai/flows/scan-website-vulnerabilities.ts';
import '@/ai/flows/remediate-vulnerability.ts';
