import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { CRYPTO_PRICES, FX, uid } from '@/lib/format';
import { initialsFromEmail } from '@/lib/cpf';
import {
  CONTACTS,
  initialBankState,
  type BankState,
  type CryptoSymbol,
  type Currency,
  type KycStatus,
  type Transaction,
} from '@/types/bank';

const STORAGE_KEY = 'aurea-bank-v1';

type BankContextValue = {
  ready: boolean;
  state: BankState;
  initials: string;
  update: (patch: Partial<BankState>) => void;
  completeOnboarding: () => void;
  unlock: (pin: string) => boolean;
  lock: () => void;
  reset: () => Promise<void>;
  setKyc: (status: KycStatus) => void;
  deposit: (cents: number) => void;
  sendPix: (contactId: string, cents: number) => string | null;
  receivePix: (cents: number) => void;
  transfer: (from: Currency, to: Currency, cents: number) => string | null;
  buyCrypto: (symbol: CryptoSymbol, brlCents: number) => string | null;
  sellCrypto: (symbol: CryptoSymbol, units: number) => string | null;
  payBill: (title: string, cents: number) => string | null;
  addPoints: (amount: number) => void;
};

const BankContext = createContext<BankContextValue | null>(null);

function addTx(list: Transaction[], tx: Omit<Transaction, 'id' | 'createdAt'>): Transaction[] {
  return [{ ...tx, id: uid('tx'), createdAt: Date.now() }, ...list].slice(0, 80);
}

export function BankProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [state, setState] = useState<BankState>(initialBankState);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) {
          const parsed = JSON.parse(raw) as BankState;
          setState({ ...initialBankState, ...parsed, unlocked: false });
        }
      })
      .catch(() => undefined)
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (!ready) return;
    const persistable = { ...state, unlocked: false };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(persistable)).catch(() => undefined);
  }, [ready, state]);

  const update = useCallback((patch: Partial<BankState>) => {
    setState((current) => ({ ...current, ...patch }));
  }, []);

  const completeOnboarding = useCallback(() => {
    setState((current) => ({
      ...current,
      onboarded: true,
      unlocked: true,
      kycStatus: 'failed',
      points: 120,
    }));
  }, []);

  const unlock = useCallback((pin: string) => {
    if (pin !== state.pin) return false;
    setState((current) => ({ ...current, unlocked: true }));
    return true;
  }, [state.pin]);

  const lock = useCallback(() => {
    setState((current) => ({ ...current, unlocked: false }));
  }, []);

  const reset = useCallback(async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setState(initialBankState);
  }, []);

  const setKyc = useCallback((status: KycStatus) => {
    setState((current) => ({ ...current, kycStatus: status }));
  }, []);

  const deposit = useCallback((cents: number) => {
    setState((current) => ({
      ...current,
      balances: { ...current.balances, BRL: current.balances.BRL + cents },
      points: current.points + Math.floor(cents / 1000),
      transactions: addTx(current.transactions, {
        title: 'Depósito via Pix',
        subtitle: 'Conta Aurea',
        amount: cents,
        currency: 'BRL',
        type: 'deposit',
      }),
    }));
  }, []);

  const sendPix = useCallback((contactId: string, cents: number) => {
    const contact = CONTACTS.find((item) => item.id === contactId);
    if (!contact) return 'Contato não encontrado.';
    if (cents <= 0) return 'Informe um valor.';
    if (state.balances.BRL < cents) return 'Saldo insuficiente.';
    setState((current) => ({
      ...current,
      balances: { ...current.balances, BRL: current.balances.BRL - cents },
      points: current.points + 5,
      transactions: addTx(current.transactions, {
        title: `Pix para ${contact.name}`,
        subtitle: contact.pixKey,
        amount: -cents,
        currency: 'BRL',
        type: 'pix',
      }),
    }));
    return null;
  }, [state.balances.BRL]);

  const receivePix = useCallback((cents: number) => {
    setState((current) => ({
      ...current,
      balances: { ...current.balances, BRL: current.balances.BRL + cents },
      transactions: addTx(current.transactions, {
        title: 'Pix recebido',
        subtitle: current.handle ? `@${current.handle}` : 'Chave Aurea',
        amount: cents,
        currency: 'BRL',
        type: 'pix',
      }),
    }));
  }, []);

  const transfer = useCallback((from: Currency, to: Currency, cents: number) => {
    if (from === to) return 'Escolha outra moeda.';
    if (cents <= 0) return 'Informe um valor.';
    if (state.balances[from] < cents) return 'Saldo insuficiente.';
    const brlValue = from === 'BRL' ? cents : Math.round((cents * FX[from]) / 100);
    const converted =
      to === 'BRL' ? brlValue : Math.round((brlValue * 100) / FX[to]);
    setState((current) => ({
      ...current,
      balances: {
        ...current.balances,
        [from]: current.balances[from] - cents,
        [to]: current.balances[to] + converted,
      },
      transactions: addTx(current.transactions, {
        title: `Câmbio ${from} → ${to}`,
        subtitle: 'Movimentar',
        amount: -cents,
        currency: from,
        type: 'fx',
      }),
    }));
    return null;
  }, [state.balances]);

  const buyCrypto = useCallback((symbol: CryptoSymbol, brlCents: number) => {
    if (brlCents <= 0) return 'Informe um valor.';
    if (state.balances.BRL < brlCents) return 'Saldo insuficiente.';
    const units = brlCents / CRYPTO_PRICES[symbol];
    setState((current) => ({
      ...current,
      balances: { ...current.balances, BRL: current.balances.BRL - brlCents },
      crypto: { ...current.crypto, [symbol]: current.crypto[symbol] + units },
      transactions: addTx(current.transactions, {
        title: `Compra de ${symbol}`,
        subtitle: `${units.toFixed(6)} ${symbol}`,
        amount: -brlCents,
        currency: 'BRL',
        type: 'crypto',
      }),
    }));
    return null;
  }, [state.balances.BRL]);

  const sellCrypto = useCallback((symbol: CryptoSymbol, units: number) => {
    if (units <= 0) return 'Informe a quantidade.';
    if (state.crypto[symbol] < units) return 'Você não tem esse saldo em cripto.';
    const brlCents = Math.round(units * CRYPTO_PRICES[symbol]);
    setState((current) => ({
      ...current,
      balances: { ...current.balances, BRL: current.balances.BRL + brlCents },
      crypto: { ...current.crypto, [symbol]: current.crypto[symbol] - units },
      transactions: addTx(current.transactions, {
        title: `Venda de ${symbol}`,
        subtitle: `${units.toFixed(6)} ${symbol}`,
        amount: brlCents,
        currency: 'BRL',
        type: 'crypto',
      }),
    }));
    return null;
  }, [state.crypto]);

  const payBill = useCallback((title: string, cents: number) => {
    if (cents <= 0) return 'Informe um valor.';
    if (state.balances.BRL < cents) return 'Saldo insuficiente.';
    setState((current) => ({
      ...current,
      balances: { ...current.balances, BRL: current.balances.BRL - cents },
      transactions: addTx(current.transactions, {
        title,
        subtitle: 'Pagamento',
        amount: -cents,
        currency: 'BRL',
        type: 'pay',
      }),
    }));
    return null;
  }, [state.balances.BRL]);

  const addPoints = useCallback((amount: number) => {
    setState((current) => ({ ...current, points: current.points + amount }));
  }, []);

  const initials = useMemo(() => initialsFromEmail(state.email || 'aurea.user@aurea.app'), [state.email]);

  const value = useMemo(
    () => ({
      ready,
      state,
      initials,
      update,
      completeOnboarding,
      unlock,
      lock,
      reset,
      setKyc,
      deposit,
      sendPix,
      receivePix,
      transfer,
      buyCrypto,
      sellCrypto,
      payBill,
      addPoints,
    }),
    [
      ready,
      state,
      initials,
      update,
      completeOnboarding,
      unlock,
      lock,
      reset,
      setKyc,
      deposit,
      sendPix,
      receivePix,
      transfer,
      buyCrypto,
      sellCrypto,
      payBill,
      addPoints,
    ],
  );

  return <BankContext.Provider value={value}>{children}</BankContext.Provider>;
}

export function useBank() {
  const ctx = useContext(BankContext);
  if (!ctx) throw new Error('useBank must be used within BankProvider');
  return ctx;
}
