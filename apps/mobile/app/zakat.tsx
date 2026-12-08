import React, { useMemo, useState } from 'react';
import { ScrollView, View, Text, TextInput, StyleSheet } from 'react-native';
import { calculateZakat } from '@islamic/core';

export default function ZakatScreen() {
  const [cash, setCash] = useState('100000');
  const [goldGrams, setGoldGrams] = useState('0');
  const [silverGrams, setSilverGrams] = useState('0');
  const [liabilities, setLiabilities] = useState('0');
  const [silverPrice, setSilverPrice] = useState('150');

  const result = useMemo(
    () =>
      calculateZakat({
        cash: Number(cash) || 0,
        goldGrams: Number(goldGrams) || 0,
        goldPricePerGram: 9500,
        silverGrams: Number(silverGrams) || 0,
        silverPricePerGram: Number(silverPrice) || 150,
        liabilities: Number(liabilities) || 0,
        nisabStandard: 'silver',
      }),
    [cash, goldGrams, silverGrams, liabilities, silverPrice]
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.resultCard}>
        <Text style={styles.badge}>PAYABLE ZAKAT (2.5%)</Text>
        <Text style={styles.bigVal}>৳ {result.estimatedZakat.toLocaleString()}</Text>
        <Text style={styles.sub}>
          Net Zakatable Wealth: ৳ {result.netZakatableWealth.toLocaleString()} •{' '}
          {result.isEligible ? 'Eligible for Zakat' : 'Below Nisab Threshold'}
        </Text>
        <Text style={styles.sub}>Nisab Threshold (Silver): ৳ {result.nisabThreshold.toLocaleString()}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Cash & Bank Savings (৳)</Text>
        <TextInput style={styles.input} keyboardType="numeric" value={cash} onChangeText={setCash} />

        <Text style={styles.label}>Gold (Grams)</Text>
        <TextInput style={styles.input} keyboardType="numeric" value={goldGrams} onChangeText={setGoldGrams} />

        <Text style={styles.label}>Silver (Grams)</Text>
        <TextInput style={styles.input} keyboardType="numeric" value={silverGrams} onChangeText={setSilverGrams} />

        <Text style={styles.label}>Silver Price per Gram (৳)</Text>
        <TextInput style={styles.input} keyboardType="numeric" value={silverPrice} onChangeText={setSilverPrice} />

        <Text style={styles.label}>Short-Term Liabilities / Debts (৳)</Text>
        <TextInput style={styles.input} keyboardType="numeric" value={liabilities} onChangeText={setLiabilities} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 14, gap: 14, paddingBottom: 32 },
  resultCard: { backgroundColor: '#065f46', borderRadius: 24, padding: 20, gap: 6 },
  badge: { fontSize: 10, fontWeight: '800', color: '#a7f3d0', letterSpacing: 0.8 },
  bigVal: { fontSize: 32, fontWeight: '900', color: '#fde68a' },
  sub: { fontSize: 12, color: '#d1fae5' },
  card: { backgroundColor: '#ffffff', borderRadius: 22, padding: 16, borderWidth: 1, borderColor: '#e2e8f0', gap: 8 },
  label: { fontSize: 12, fontWeight: '700', color: '#334155', marginTop: 4 },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    backgroundColor: '#f8fafc',
  },
});
