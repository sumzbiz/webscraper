export type Severity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFORMATIONAL';
export type Status = 'OPEN' | 'CLOSED' | 'IN_PROGRESS' | 'RESOLVED' | 'NEW';

export type Vulnerability = {
  id: string;
  title: string;
  severity: Severity;
  status: Status;
  source: string;
  timestamp: string;
  description: string;
  cvss: number;
};
