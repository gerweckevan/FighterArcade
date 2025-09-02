import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import NeonBackground from '../components/NeonBackground';
import { NeonHeader, NeonButton } from '../components/Neon';
import { theme } from '../theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../lib/useAuth';
import { postAcceptance } from '../lib/api';

export default function Terms({ navigation }: any) {
  const { session } = useAuth();
  const token = session?.access_token as string | undefined;
  async function onAccept(){
    await AsyncStorage.setItem('acceptedTermsV2', 'true');
    const ts = Date.now();
    await AsyncStorage.setItem('acceptedTermsV2_at', String(ts));
    try { if (token) { await postAcceptance(token, 'v2', ts); } } catch {}
    navigation.reset({ index: 0, routes: [{ name: 'EULA' }] });
  }
  return (
    <NeonBackground>
      <NeonHeader title="Terms & Conditions" onBack={() => navigation.goBack()} />
      <Text style={{ color: theme.textMuted, fontSize: 12, marginTop: 6, marginLeft: 16 }}>{`Updated: ${new Date('2025-09-01').toLocaleDateString()}`}</Text>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <View style={{ gap: 12 }}>
          <Text style={{ color: theme.text, fontSize: 14 }}>1. You must be at least 18 years old to participate.</Text>
          <Text style={{ color: theme.text, fontSize: 14 }}>2. All entry fees, scores, and payouts are final and recorded on-chain.</Text>
          <Text style={{ color: theme.text, fontSize: 14 }}>3. SOL Fighter is not responsible for lost private keys, wallet issues, or network outages.</Text>
          <Text style={{ color: theme.text, fontSize: 14 }}>4. Rewards are not guaranteed and may fluctuate with token prices.</Text>
          <Text style={{ color: theme.text, fontSize: 14 }}>5. Any attempt to cheat, exploit, or manipulate gameplay or payouts will result in disqualification.</Text>
          <Text style={{ color: theme.text, fontSize: 14 }}>6. Limitation of Liability: SOL Fighter, its developers, and affiliates shall not be liable for indirect, incidental, special, consequential, or punitive damages, including loss of funds, profits, data, or goodwill, arising out of or related to your use of the app, tournaments, payouts, or blockchain interactions—even if advised of the possibility of such damages.</Text>
          <NeonButton onPress={() => navigation.navigate('Privacy')}>View Privacy Policy</NeonButton>
          <NeonButton onPress={() => navigation.navigate('EULA')}>View EULA</NeonButton>
          <NeonButton onPress={onAccept}>Accept & Continue</NeonButton>
        </View>
      </ScrollView>
    </NeonBackground>
  );
}
