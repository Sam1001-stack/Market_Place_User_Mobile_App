import {format, formatDistanceToNow, parseISO} from 'date-fns';

export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(iso: string): string {
  return format(parseISO(iso), 'MMM d, yyyy');
}

export function formatRelative(iso: string): string {
  return formatDistanceToNow(parseISO(iso), {addSuffix: true});
}

export function discountPercent(price: number, compareAt: number): number {
  if (compareAt <= 0 || compareAt <= price) {
    return 0;
  }
  return Math.round(((compareAt - price) / compareAt) * 100);
}

export function truncate(str: string, n: number): string {
  if (str.length <= n) {
    return str;
  }
  return str.slice(0, n).trimEnd() + '…';
}
