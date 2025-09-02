import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { listTournaments, getTournament } from '../lib/api';
import { useQuery } from '@tanstack/react-query';
import { subscribeTournament } from '../lib/realtime';
import { PINNED_KEY } from '../lib/useAuth';
import { NeonButton } from './Neon';

export default function LeaderboardWidget({ tournamentId, onOpen, refreshKey }: { tournamentId?: string, onOpen?: (id:string)=>void, refreshKey?: number }){
  const [tid, setTid] = React.useState<string|undefined>(tournamentId);
  const { data: list } = useQuery({ queryKey:['tlist-mini'], queryFn: listTournaments });
  async function chooseDefault(){
    try { const pinned = await AsyncStorage.getItem(PINNED_KEY); if (pinned) { setTid(pinned); return; } } catch {}
    if (list?.length) { const open = [...list].filter((t:any)=>t.status==='open').sort((a:any,b:any)=>new Date(a.startsAt)-new Date(b.startsAt))[0]; setTid(open?.id || list[0]?.id); }
  }
  React.useEffect(()=>{ if (!tournamentId) chooseDefault(); else setTid(tournamentId); }, [tournamentId, list, refreshKey]);
  const { data, isLoading } = useQuery({ queryKey:['tmini', tid], queryFn: ()=> tid ? getTournament(tid) : Promise.resolve(null) });
  const [top, setTop] = React.useState<any[]>([]);
  React.useEffect(()=>{ if (data?.leaderboard) setTop(data.leaderboard.slice(0,5)); }, [data]);
  React.useEffect(()=>{ if (!tid) return; const h = subscribeTournament(tid, (evt)=>{ if (evt.type === 'tournament:leaderboard' && evt.data.tournamentId === tid) setTop((evt.data.top||[]).slice(0,5)); }); return ()=>h.close(); }, [tid]);
  if (!tid) return null;
  if (isLoading) return (<View style={{ padding:12, backgroundColor:'#0b1220', borderRadius:12 }}><ActivityIndicator /><Text style={{ color:'#9ef' }}>Loading leaderboard…</Text></View>);
  return (
    <View style={{ backgroundColor:'#06101e', borderRadius:12, padding:12, borderWidth:1, borderColor:'#00E5FF22' }}>
      <View style={{ flexDirection:'row', justifyContent:'space-between', alignItems:'center' }}>
        <Text style={{ color:'#0ff', fontWeight:'700' }}>Leaderboard</Text>
        <NeonButton onPress={()=>onOpen?.(tid!)}>Open Lobby</NeonButton>
      </View>
      <Text style={{ color:'#9ef', marginBottom:6 }}>{data?.title||'—'}</Text>
      {top.map((e:any, i:number)=> <Text key={i} style={{ color:'#fff' }}>{i+1}. {String(e.userId).slice(0,6)}… — {e.score}</Text>)}
      {top.length===0 && <Text style={{ color:'#666' }}>No scores yet — be the first!</Text>}
    </View>
  );
}
