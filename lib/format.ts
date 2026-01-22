// lib/format.ts

// $2,340.32
const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const fmtUSD = (n: number | null | undefined) =>
  n == null || !Number.isFinite(n) ? '—' : usd.format(n);

// If you store cents as integers (recommended for accuracy):
export const fmtUSDCents = (cents: number | null | undefined) =>
  cents == null || !Number.isFinite(cents) ? '—' : usd.format(cents / 100);

// 23.43% when your value is a DECIMAL (0.2343)
export const fmtPercentFromDecimal = (v: number | null | undefined) =>
  v == null || !Number.isFinite(v)
    ? '—'
    : new Intl.NumberFormat('en-US', {
        style: 'percent',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(v);

// 23.43% when your value is already a WHOLE percent (23.4325)
const twoDec = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
export const fmtPercentFromWhole = (v: number | null | undefined) =>
  v == null || !Number.isFinite(v) ? '—' : `${twoDec.format(v)}%`;

// Extras you might want:
export const fmtCompact = (v: number) =>
  new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(v); // 12.3K
