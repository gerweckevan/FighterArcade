import React, { useState } from 'react';
import { View, Text, Alert } from 'react-native';
import { useAuth } from '../lib/useAuth';
import { getMyEntry, submitScoreTourney } from '../lib/api';
import { subscribeTournament } from '../lib/realtime';
import { NeonHeader, NeonButton } from '../components/Neon';
import NeonBackground from '../components/NeonBackground';

export default function FinalFighter({ route, navigation }: any){
  const { tournamentId, title } = route.params || {};
  const { session } = useAuth();
  const token = session?.access_token;
  const [top, setTop] = useState<any[]>([]);
  const [paid, setPaid] = useState<boolean>(false);
  React.useEffect(()=>{
    if (!tournamentId || !token) return;
    getMyEntry(tournamentId, token).then(res => setPaid(!!res.paid));
    const h = subscribeTournament(tournamentId, (evt)=>{ if (evt.type === 'tournament:leaderboard' && evt.data.tournamentId === tournamentId) setTop(evt.data.top); });
    return ()=> h.close();
  }, [tournamentId, token]);
  async function onGameOver(score:number){
    if (!tournamentId || !token) { Alert.alert('Not ready', 'Sign in and open via a tournament.'); return; }
    try { await submitScoreTourney(tournamentId, token, score); Alert.alert('Submitted', `Score ${score} sent!`); } catch (e:any) { Alert.alert('Submit failed', String(e?.message||e)); }
  }
  return (
    <NeonBackground>
      <NeonHeader title={title || 'FinalFighter'} onBack={()=>navigation.goBack()} />
      {!paid ? (
        <View style={{ flex:1, alignItems:'center', justifyContent:'center' }}>
          <Text style={{ color:'#fff', marginBottom: 8 }}>You must pay the buy‑in to play this tournament.</Text>
        </View>
      ) : (
        <View style={{ flex:1, alignItems:'center', justifyContent:'center' }}>
          <Text style={{ color:'#9ef', marginBottom: 6 }}>Pretend FinalFighter gameplay here…</Text>
          <NeonButton onPress={()=>onGameOver(1337)}>Fake Game Over (1337)</NeonButton>
        </View>
      )}
      <View style={{ padding: 12, borderTopWidth: 1, borderColor: '#122' }}>
        <Text style={{ color:'#9ef' }}>Top (live)</Text>
        {top.slice(0,5).map((e:any, i:number)=> <Text key={i} style={{ color:'#fff' }}>{i+1}. {String(e.userId).slice(0,6)}… — {e.score}</Text>)}
      </View>
    </NeonBackground>
  );
}
