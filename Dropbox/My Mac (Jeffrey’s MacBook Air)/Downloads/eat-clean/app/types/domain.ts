// app/types/domain.ts
// Centralize inferred types from API helpers, so screens don't re-declare shapes.

export type RecentScan = Awaited<ReturnType<typeof import('../../lib/api').getRecentScans>>[number];

export type ScanHistoryItem = Awaited<
  ReturnType<typeof import('../../lib/api').getScanHistory>
>[number];

export type WeeklyInsights = Awaited<ReturnType<typeof import('../../lib/api').getWeeklyInsights>>;
