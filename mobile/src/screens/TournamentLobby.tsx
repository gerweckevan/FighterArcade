import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { getTournament } from '../lib/api';
import { useQuery } from '@tanstack/react-query';
import { subscribeTournament } from '../lib/realtime';
import { NeonHeader } from '../components/Neon';
import NeonBackground from '../components/NeonBackground';

export default function TournamentLobby({ route, navigation }: any) {
  const id = route.params.id as string;
  const { data, isLoading } = useQuery({ queryKey:['tourney', id], queryFn: ()=> getTournament(id) });
  const [top, setTop] = React.useState<any[]>([]);
  React.useEffect(()=>{ if (data?.leaderboard) setTop(data.leaderboard); }, [data]);
  React.useEffect(()=>{
    const h = subscribeTournament(id, (evt)=>{
      if (evt.type === 'tournament:leaderboard' && evt.data.tournamentId === id) setTop(evt.data.top);
    });
    return ()=> h.close();
  }, [id]);
  if (isLoading) return <NeonBackground><NeonHeader title="Lobby" onBack={()=>navigation.goBack()} /><View style={{ padding:20 }}><Text style={{ color:'#9ef' }}>Loading…</Text></View></NeonBackground>;
  return (
    <NeonBackground>
      <NeonHeader title={data.title} subtitle={`${data.status} • ${(data.prizePoolSolLamports||0)/1_000_000_000} SOL`} onBack={()=>navigation.goBack()} />
      <View style={{ padding:20 }}>
        {data.payoutMode === 'UNIFIED' && <Text style={{ color:'#6aa' }}>Unified pool (rate: {data.satsPerSOL || 0} sats/SOL)</Text>}
        <Text style={{ marginTop:12, color:'#E6F6FF', fontWeight:'600' }}>Live Leaderboard</Text>
        <FlatList data={top||[]} keyExtractor={(x:any)=>x.id} renderItem={({item, index}) => (
          <View style={{ flexDirection:'row', justifyContent:'space-between', paddingVertical:6, borderBottomWidth:1, borderColor:'#0b1220' }}>
            <Text style={{ color:'#9ef' }}>{index+1}. {item.userId.slice(0,6)}…</Text>
            <Text style={{ color:'#9ef' }}>Score: {item.score}</Text>
            <Text style={{ color:'#9ef' }}>{item.paid ? '✅' : '⏳'}</Text>
          </View>
        )} />
      </View>
    </NeonBackground>
  );
}
