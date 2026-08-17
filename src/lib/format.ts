export function formatMoney(cents: number, currency: 'BRL' | 'USD' | 'EUR' = 'BRL') {
  const map = { BRL: 'pt-BR', USD: 'en-US', EUR: 'de-DE' } as const;
  return new Intl.NumberFormat(map[currency], {
    style: 'currency',
    currency,
  }).format(cents / 100);
}

export function formatDate(timestamp: number) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(timestamp));
}

export function uid(prefix = 'id') {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
}

export const FX = {
  USD: 545,
  EUR: 620,
} as const;

export const CRYPTO_PRICES: Record<'BTC' | 'ETH' | 'SOL', number> = {
  BTC: 612_450_00,
  ETH: 18_320_00,
  SOL: 842_00,
};
