// ---------------------------------------------------------------------------
// Status progress percentage (used in admin pipeline view)
// ---------------------------------------------------------------------------
const STATUS_PROGRESS: Record<string, number> = {
  'Reviewing Brief': 15,
  'Brief Accepted':  30,
  'Discovery Call':  45,
  'Development':     60,
  'Testing':         80,
  'Completed':       100,
};

export function getStatusProgress(status: string): number {
  return STATUS_PROGRESS[status] ?? 0;
}

// ---------------------------------------------------------------------------
// Status level (used in client dashboard roadmap)
// ---------------------------------------------------------------------------
const STATUS_LEVEL: Record<string, number> = {
  'Reviewing Brief': 1,
  'Brief Accepted':  2,
  'Discovery Call':  3,
  'Development':     4,
  'Testing':         5,
  'Completed':       6,
};

export function getStatusLevel(status: string): number {
  return STATUS_LEVEL[status] ?? 1;
}

// ---------------------------------------------------------------------------
// Business type emoji (used in both admin and client dashboard)
// ---------------------------------------------------------------------------
const BUSINESS_ICONS: Array<[string, string]> = [
  ['Retail',        '📦'],
  ['Agency',        '🖥️'],
  ['E-Commerce',    '📦'],
  ['Service-Based', '🕹️'],
  ['Government',    '🧱'],
  ['Individual',    '💎'],
];

export function getBusinessIcon(business: string): string {
  return BUSINESS_ICONS.find(([key]) => business.includes(key))?.[1] ?? '👾';
}
