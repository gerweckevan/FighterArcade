import React from 'react';
import { View, Text } from 'react-native';
import { useAuth, isAdmin } from '../lib/useAuth';
import LeaderboardWidget from '../components/LeaderboardWidget';
import WidgetSettingsModal from '../components/WidgetSettingsModal';
import { NeonHeader, NeonButton } from '../components/Neon';
import NeonBackground from '../components/NeonBackground';

export default function Home({ navigation }:any){
  const { user, signOut } = useAuth();
  const admin = isAdmin(user);
  const [showSettings, setShowSettings] = React.useState(false);
  const [refreshKey, setRefreshKey] = React.useState(0);
  function onSaved(){ setRefreshKey(k=>k+1); }
  return (
    <NeonBackground>
      <NeonHeader title="Solana Fighter" subtitle="neon ui" />
      <View style={{ padding:20, gap:12 }}>
        <Text style={{ color:'#9ef' }}>Welcome{user?.email ? `, ${user.email}` : ''}</Text>
        <LeaderboardWidget onOpen={(id)=>navigation.navigate('Lobby', { id })} refreshKey={refreshKey} />
        <NeonButton onPress={()=>setShowSettings(true)}>Widget settings</NeonButton>
        <NeonButton onPress={()=>navigation.navigate('Tournaments')}>Tournaments</NeonButton>
        {admin && <NeonButton onPress={()=>navigation.navigate('Admin')}>Admin</NeonButton>}
        <NeonButton onPress={signOut}>Sign out</NeonButton>
        {!admin && <Text style={{ color:'#666' }}>Admin tools hidden (not admin).</Text>}
      </View>
      <WidgetSettingsModal visible={showSettings} onClose={()=>setShowSettings(false)} onSaved={onSaved} />
    </NeonBackground>
  );
}
