/** Formats an amount as Canadian dollars, e.g. $89.00. */
export function money(amount: number): string {
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
    maximumFractionDigits: 2,
  }).format(amount);
}

export type PriceQuote = {
  subtotal: number;
  fee: number;
  tax: number;
  total: number;
};

/**
 * Builds the demo price breakdown for a trip.
 * Demo-only fee schedule; this is not Turo pricing.
 */
export function quote(price: number, days: number): PriceQuote {
  const subtotal = price * days;
  const fee = 15;
  const tax = Math.round((subtotal + fee) * 0.05 * 100) / 100;
  const total = Math.round((subtotal + fee + tax) * 100) / 100;
  return { subtotal, fee, tax, total };
}

/** Returns true when `value` is a real calendar date (YYYY-MM-DD) today or later. */
export function validStartDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day &&
    date >= today
  );
}

/** Tomorrow's date as a YYYY-MM-DD string, used as the default trip start. */
export function tomorrow(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}
