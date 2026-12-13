export function parsePageParam(raw: string | null, totalPages: number): number {
  const safeTotal = Math.max(1, totalPages);
  if (!raw || !/^\d+$/.test(raw.trim())) {
    return 1;
  }
  const parsed = Number.parseInt(raw.trim(), 10);
  if (!Number.isFinite(parsed) || parsed < 1) {
    return 1;
  }
  return Math.min(parsed, safeTotal);
}
