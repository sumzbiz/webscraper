# **App Name**: VulnAlert

## Core Features:

- Fuzzy Matching Tool: Generates fuzzy title signatures to deduplicate alerts with similar issues using a tool.
- Severity Enrichment Tool: Heuristic scoring based on keywords, affected surface, and exploit mentions using a tool.
- Alert Dashboard: Displays a sortable, filterable table of vulnerabilities in real-time.
- Health Check Monitoring: Automated scans of logs for function errors, backlog, and dead-letters.
- Webhook Alerts: Signed webhook notifications providing real-time alerts with retry/backoff.
- Template Management System: Admins approve or update parsing templates via dashboard.
- Dead-letter Reprocessing: Retry mechanism for failed ingests and webhooks.
- Daily Backup & Export: Automated Firestore-to-GCS export with checksums.
- Signed URL Generator: Admin-only tool for sharing raw snapshots with auditors/judges.
- Realtime FCM Push Notifications: Low-latency alert delivery to dashboard/mobile.
- Role-based Access Control (RBAC): Enforce permissions for admins vs scraper accounts.
- Source Reliability Metrics: Track ingest success/failure per source.
- Scheduled Health Reports: Daily email of ingestion & dedupe stats.
- Self-Healing Mechanism: Auto-requeue stuck jobs and monitor dead letters.
- Exploit PoC Detection: Flag alerts mentioning proof-of-concept exploit code using a tool.
- Cost Optimizer: TTL cleanup, batched writes, minimal indexes.
- Dashboard Analytics: Charts for severity trends, top sources, dedupe efficiency.
- Emulator-first Development: Local Firebase Emulator Suite workflows.
- CI/CD Automation: GitHub Actions pipeline for lint, test, emulator e2e, and deploy.

## Style Guidelines:

- Base background: near-black (#0d1117) or dark gradient.
- Text: high-contrast gray/white (#e6edf3) with accent neon highlights.
- Accent colors: cyber green (#00ff88), electric blue (#00e0ff), and optional warning red (#ff0055) for CRITICAL alerts.
- Table rows: alternating dark shades with hover glow effects.
- Cards & panels: rounded corners, soft shadows, subtle neon borders.
- Fonts: modern monospaced (e.g., JetBrains Mono or Fira Code) for 
hacker feel.
- Alert Table: sortable, filterable, severity levels color-coded (CRITICAL in red, HIGH in orange, MEDIUM in yellow, LOW in green).
- Sidebar/Navigation: collapsible with glowing active link.
- Top Bar: shows project name + status indicator (green = healthy, red = issues).
- Dashboard Widgets: neon-outlined cards for: recent alerts, failing templates, system health.
- Subtle flicker/glow effects on critical alerts.
- Smooth transitions for hover, expand/collapse, and filter actions.
- Optional terminal-like typewriter intro effect for page headers.
- Maintain text readability (WCAG AA contrast).
- Dark theme toggle (light/dark).