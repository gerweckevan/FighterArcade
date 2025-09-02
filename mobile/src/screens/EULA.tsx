import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import NeonBackground from '../components/NeonBackground';
import { NeonHeader, NeonButton } from '../components/Neon';
import { theme } from '../theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { Asset } from 'expo-asset';
import { useAuth } from '../lib/useAuth';
import { postEulaAcceptance } from '../lib/api';

async function downloadPdf(assetModule: any) { const asset = Asset.fromModule(assetModule); await asset.downloadAsync(); const dest = FileSystem.cacheDirectory + (asset.name || 'legal') + '.pdf'; await FileSystem.copyAsync({ from: asset.localUri!, to: dest }); if (await Sharing.isAvailableAsync()) { await Sharing.shareAsync(dest); } }

export default function EULA({ navigation }: any) {
  const { session } = useAuth();
  const token = session?.access_token as string | undefined;
  const [accepted, setAccepted] = React.useState<boolean>(false);
  React.useEffect(()=>{ (async ()=>{ const v = await AsyncStorage.getItem('acceptedEULA_v2'); setAccepted(v === 'true'); })(); }, []);
  async function onAccept(){
    const ts = Date.now();
    await AsyncStorage.setItem('acceptedEULA_v2', 'true');
    await AsyncStorage.setItem('acceptedEULA_v2_at', String(ts));
    try { if (token) { await postEulaAcceptance(token, 'v2', ts); } } catch {}
    setAccepted(true);
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  }
  return (
    <NeonBackground>
      <NeonHeader title="End User License Agreement (EULA)" onBack={() => navigation.goBack()} />
      <Text style={{ color: theme.textMuted, fontSize: 12, marginTop: 6, marginLeft: 16 }}>{`Updated: ${new Date('2025-09-01').toLocaleDateString()} (v2)`}</Text>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <View style={{ gap: 12 }}>
          <Text style={{ color: theme.text, fontSize: 16, fontWeight: '700' }}>1. License Grant</Text>
          <Text style={{ color: theme.text, fontSize: 14 }}>SOL Fighter grants you a limited, non-exclusive, non-transferable, revocable license to use the app for personal, non-commercial purposes, subject to these terms.</Text>
          <Text style={{ color: theme.text, fontSize: 16, fontWeight: '700' }}>2. Restrictions</Text>
          <Text style={{ color: theme.text, fontSize: 14 }}>You may not copy, modify, reverse engineer, decompile, disassemble, attempt to derive source code, or bypass security features of the app. You may not use the app for unlawful purposes.</Text>
          <Text style={{ color: theme.text, fontSize: 16, fontWeight: '700' }}>3. Ownership</Text>
          <Text style={{ color: theme.text, fontSize: 14 }}>All rights, title, and interest in the app (including code, assets, and trademarks) are owned by SOL Fighter or its licensors. This EULA does not grant any ownership rights.</Text>
          <Text style={{ color: theme.text, fontSize: 16, fontWeight: '700' }}>4. Third-Party Services</Text>
          <Text style={{ color: theme.text, fontSize: 14 }}>The app may integrate with third-party services and blockchains. SOL Fighter is not responsible for third-party terms, outages, or actions.</Text>
          <Text style={{ color: theme.text, fontSize: 16, fontWeight: '700' }}>5. Termination</Text>
          <Text style={{ color: theme.text, fontSize: 14 }}>We may suspend or terminate your access if you breach this EULA. Upon termination, you must cease using the app and delete all copies.</Text>
          <Text style={{ color: theme.text, fontSize: 16, fontWeight: '700' }}>6. Disclaimer</Text>
          <Text style={{ color: theme.text, fontSize: 14 }}>The app is provided “AS IS” without warranties of any kind. Use at your own risk.</Text>
          <Text style={{ color: theme.text, fontSize: 16, fontWeight: '700' }}>7. Limitation of Liability</Text>
          <Text style={{ color: theme.text, fontSize: 14 }}>To the maximum extent permitted by law, SOL Fighter will not be liable for indirect, incidental, special, consequential, punitive damages, or lost profits/data arising from your use of the app.</Text>
          <Text style={{ color: theme.text, fontSize: 16, fontWeight: '700' }}>8. Governing Law</Text>
          <Text style={{ color: theme.text, fontSize: 14 }}>These terms are governed by the laws of the applicable jurisdiction as set forth in the Terms & Conditions.</Text>
          <Text style={{ color: theme.text, fontSize: 16, fontWeight: '700' }}>9. Changes</Text>
          <Text style={{ color: theme.text, fontSize: 14 }}>We may update this EULA from time to time. Your continued use after changes indicates acceptance.</Text>
          {!accepted ? (<NeonButton onPress={onAccept}>Accept EULA</NeonButton>) : (<Text style={{ color: theme.textMuted }}>EULA v2 accepted on this device.</Text>)}
          <NeonButton onPress={() => downloadPdf(require('../../assets/legal/eula_v2.pdf'))}>Download PDF</NeonButton>
        </View>
      </ScrollView>
    </NeonBackground>
  );
}
