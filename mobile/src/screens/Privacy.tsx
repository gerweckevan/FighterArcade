import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import NeonBackground from '../components/NeonBackground';
import { NeonHeader, NeonButton } from '../components/Neon';
import { theme } from '../theme';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { Asset } from 'expo-asset';
async function downloadPdf(assetModule: any) { const asset = Asset.fromModule(assetModule); await asset.downloadAsync(); const dest = FileSystem.cacheDirectory + (asset.name || 'legal') + '.pdf'; await FileSystem.copyAsync({ from: asset.localUri!, to: dest }); if (await Sharing.isAvailableAsync()) { await Sharing.shareAsync(dest); } }
export default function Privacy({ navigation }: any) {
  return (
    <NeonBackground>
      <NeonHeader title="Privacy Policy" onBack={() => navigation.goBack()} />
      <Text style={{ color: theme.textMuted, fontSize: 12, marginTop: 6, marginLeft: 16 }}>{`Updated: ${new Date('2025-09-01').toLocaleDateString()}`}</Text>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <View style={{ gap: 12 }}>
          <Text style={{ color: theme.text, fontSize: 14 }}>We collect only what is necessary to operate tournaments, authenticate users, and process payouts. We do not sell personal data.</Text>
          <Text style={{ color: theme.text, fontSize: 14 }}>Account Data: email (if used), display name, and basic profile.</Text>
          <Text style={{ color: theme.text, fontSize: 14 }}>Usage Data: app interactions, participation, leaderboards, and scores.</Text>
          <Text style={{ color: theme.text, fontSize: 14 }}>Wallet Data: public address and transaction references required to verify entry fees and payouts.</Text>
          <Text style={{ color: theme.text, fontSize: 14 }}>Device Data: non-identifying info (app version, OS) to improve stability.</Text>
          <NeonButton onPress={() => downloadPdf(require('../../assets/legal/privacy_v1.pdf'))}>Download PDF</NeonButton>
        </View>
      </ScrollView>
    </NeonBackground>
  );
}
