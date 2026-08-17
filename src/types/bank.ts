export type Currency = 'BRL' | 'USD' | 'EUR';
export type CryptoSymbol = 'BTC' | 'ETH' | 'SOL';
export type KycStatus = 'pending' | 'failed' | 'verified';
export type TransactionType = 'pix' | 'deposit' | 'transfer' | 'card' | 'crypto' | 'pay' | 'fx';

export type Transaction = {
  id: string;
  title: string;
  subtitle: string;
  amount: number;
  currency: Currency;
  type: TransactionType;
  createdAt: number;
};

export type Contact = {
  id: string;
  name: string;
  pixKey: string;
  initials: string;
};

export type BankState = {
  onboarded: boolean;
  unlocked: boolean;
  phone: string;
  email: string;
  pin: string;
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  residenceCountry: string;
  nationality: string;
  documentType: 'cnh' | 'rg' | 'passport';
  taxBrazilOnly: boolean;
  cpf: string;
  purposes: string[];
  handle: string;
  notificationsEnabled: boolean;
  invoiceDueDay: number;
  kycStatus: KycStatus;
  balances: Record<Currency, number>;
  crypto: Record<CryptoSymbol, number>;
  points: number;
  transactions: Transaction[];
};

export const CONTACTS: Contact[] = [
  { id: 'c1', name: 'Maria Silva', pixKey: 'maria.silva@email.com', initials: 'MS' },
  { id: 'c2', name: 'João Santos', pixKey: '(11) 98888-1234', initials: 'JS' },
  { id: 'c3', name: 'Ana Costa', pixKey: 'ana.costa@aurea.app', initials: 'AC' },
  { id: 'c4', name: 'Pedro Lima', pixKey: '129.847.330-22', initials: 'PL' },
];

export const initialBankState: BankState = {
  onboarded: false,
  unlocked: false,
  phone: '',
  email: '',
  pin: '',
  birthDay: '',
  birthMonth: '',
  birthYear: '',
  residenceCountry: 'BR',
  nationality: 'BR',
  documentType: 'cnh',
  taxBrazilOnly: true,
  cpf: '',
  purposes: [],
  handle: '',
  notificationsEnabled: false,
  invoiceDueDay: 10,
  kycStatus: 'pending',
  balances: { BRL: 0, USD: 0, EUR: 0 },
  crypto: { BTC: 0, ETH: 0, SOL: 0 },
  points: 120,
  transactions: [],
};
