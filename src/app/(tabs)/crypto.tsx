import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Card, PrimaryButton, Screen, Subtitle, Title } from '@/components/ui';
import { Colors, Space } from '@/constants/theme';
import { useBank } from '@/context/BankContext';
import { CRYPTO_PRICES, formatMoney } from '@/lib/format';
import type { CryptoSymbol } from '@/types/bank';

const ASSETS: { symbol: CryptoSymbol; name: string; change: string }[] = [
  { symbol: 'BTC', name: 'Bitcoin', change: '+1,4%' },
  { symbol: 'ETH', name: 'Ethereum', change: '-0,6%' },
  { symbol: 'SOL', name: 'Solana', change: '+3,1%' },
];

export default function CryptoScreen() {
  const { state, buyCrypto, sellCrypto } = useBank();
  const [message, setMessage] = useState('');

  const trade = (symbol: CryptoSymbol, buy: boolean) => {
    const error = buy ? buyCrypto(symbol, 10_000) : sellCrypto(symbol, 0.001);
    setMessage(error ?? (buy ? `Compra de R$ 100 em ${symbol} feita.` : `Venda de 0,001 ${symbol} feita.`));
  };

  return (
    <Screen scroll>
      <Title>Cripto</Title>
      <Subtitle>Compre e venda criptomoedas direto da sua conta Aurea em BRL.</Subtitle>
      {ASSETS.map((asset) => (
        <Card key={asset.symbol} style={styles.card}>
          <View style={styles.row}>
            <View>
              <Text style={styles.name}>{asset.symbol} · {asset.name}</Text>
              <Text style={styles.price}>{formatMoney(CRYPTO_PRICES[asset.symbol])}</Text>
              <Text style={styles.hold}>Saldo: {state.crypto[asset.symbol].toFixed(6)}</Text>
            </View>
            <Text style={styles.change}>{asset.change}</Text>
          </View>
          <View style={styles.actions}>
            <Pressable style={styles.mini} onPress={() => trade(asset.symbol, true)}>
              <Text style={styles.miniText}>Comprar R$ 100</Text>
            </Pressable>
            <Pressable style={styles.miniGhost} onPress={() => trade(asset.symbol, false)}>
              <Text style={styles.miniGhostText}>Vender 0,001</Text>
            </Pressable>
          </View>
        </Card>
      ))}
      {message ? <Text style={styles.msg}>{message}</Text> : null}
      <PrimaryButton label="Depositar para investir" onPress={() => router.push('/deposit')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { marginTop: Space.md, gap: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  name: { color: Colors.white, fontWeight: '800' },
  price: { color: Colors.white, marginTop: 4 },
  hold: { color: Colors.textMuted, marginTop: 4, fontSize: 12 },
  change: { color: Colors.success, fontWeight: '700' },
  actions: { flexDirection: 'row', gap: 8 },
  mini: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: 'center',
  },
  miniText: { color: Colors.black, fontWeight: '700', fontSize: 12 },
  miniGhost: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: 'center',
  },
  miniGhostText: { color: Colors.white, fontWeight: '700', fontSize: 12 },
  msg: { color: Colors.textSecondary, marginVertical: 8 },
});
