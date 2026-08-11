export function fmtMoney(symbol: string, n: number): string {
  return `${symbol}${Math.round(n).toLocaleString()}`;
}

export function fmtCompact(symbol: string, n: number): string {
  const abs = Math.abs(n);
  if (abs >= 1_000_000) return `${symbol}${(n / 1_000_000).toFixed(1)}M`;
  if (abs >= 1_000) return `${symbol}${(n / 1_000).toFixed(n >= 10_000 ? 0 : 1)}K`;
  return `${symbol}${Math.round(n)}`;
}

export function fmtNumber(n: number): string {
  return Math.round(n).toLocaleString();
}
