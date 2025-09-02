import React from 'react';
import { View, Text, FlatList, Switch, TextInput, Share, ScrollView } from 'react-native';
import { listTournaments, adminUpdateConfig, adminSettle, adminRefreshPrice, adminPriceState } from '../lib/api';
import { useQuery } from '@tanstack/react-query';
import { useAuth, isAdmin } from '../lib/useAuth';
import { subscribeTournament } from '../lib/realtime';
import * as Clipboard from 'expo-clipboard';
import DeepLinkQRModal from '../components/DeepLinkQRModal';
import { useToast } from '../components/Toast';
import { NeonHeader, NeonButton } from '../components/Neon';
import NeonBackground from '../components/NeonBackground';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AdminPanel({ navigation }: any){
  // Local EULA acceptance status
  const [eulaAccepted, setEulaAccepted] = React.useState<string | null>(null);
  const [eulaAt, setEulaAt] = React.useState<string | null>(null);
  React.useEffect(()=>{(async()=>{try{const v=await AsyncStorage.getItem('acceptedEULA_v2');const t=await AsyncStorage.getItem('acceptedEULA_v2_at');setEulaAccepted(v);setEulaAt(t);}catch{}})();},[]);

  const toast = useToast();
  const { session, user } = useAuth();
  const token = session?.access_token as string;
  const admin = isAdmin(user);
  const { data, isLoading, refetch } = useQuery({ queryKey:['tournaments'], queryFn: listTournaments });
  const [priceState, setPriceState] = React.useState<any>(null);

  React.useEffect(()=>{ if (token && admin) adminPriceState(token).then(setPriceState).catch(()=>{}); }, [token, admin]);

  if (!admin) {
    return (
      <NeonBackground>
        <NeonHeader title="Admin" onBack={()=>navigation.goBack()} />
        <View style={{ margin: 16, padding: 12, borderRadius: 12, backgroundColor: '#0F1629', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' }}>
          <Text style={{ color:'#9BB1D4', marginBottom: 6 }}>EULA Acceptance</Text>
          <Text style={{ color:'#E8F1FF' }}>acceptedEULA_v2: {String(eulaAccepted)}</Text>
          <Text style={{ color:'#E8F1FF' }}>acceptedAt: {eulaAt ? new Date(Number(eulaAt)).toLocaleString() : '—'}</Text>
        </View>
        <View style={{ padding:20 }}>
          <Text style={{ color:'#E6F6FF', marginBottom:6, fontSize:22 }}>Admin</Text>
          <Text style={{ color:'#9ef' }}>You are not authorized to view this page.</Text>
        </View>
      </NeonBackground>
    );
  }

  async function refreshPrice(){
    try { await adminRefreshPrice(token); setPriceState(await adminPriceState(token)); toast.show('Price refreshed'); refetch(); } 
    catch{ toast.show('Refresh failed'); }
  }
  async function updateConfig(t:any, patch:any){
    try { await adminUpdateConfig(t.id, token, patch); toast.show('Updated'); refetch(); } catch{ toast.show('Update failed'); }
  }
  async function settle(t:any){
    try { await adminSettle(t.id, token); toast.show('Tournament settled'); refetch(); } catch{ toast.show('Settle failed'); }
  }

  const [live, setLive] = React.useState<any>({});
  const subs = React.useRef<any>({});
  function toggleLive(t:any, on:boolean){
    setLive((prev:any)=>({ ...prev, [t.id]: on ? { on:true, top:[], poolSat: 0, poolSol: 0 } : { on:false } }));
    if (on) {
      subs.current[t.id]?.close?.();
      subs.current[t.id] = subscribeTournament(t.id, (evt:any)=>{
        setLive((prev:any)=>{
          const cur = prev[t.id] || {};
          if (evt.type === 'tournament:leaderboard' && evt.data.tournamentId === t.id) return { ...prev, [t.id]: { ...cur, on:true, top: evt.data.top } };
          if (evt.type === 'tournament:pool' && evt.data.tournamentId === t.id) return { ...prev, [t.id]: { ...cur, on:true, poolSat: evt.data.prizePoolSat } };
          if (evt.type === 'tournament:poolSol' && evt.data.tournamentId === t.id) return { ...prev, [t.id]: { ...cur, on:true, poolSol: (evt.data.prizePoolSolLamports||0)/1_000_000_000 } };
          if (evt.type === 'tournament:settled' && evt.data.tournamentId === t.id) return { ...prev, [t.id]: { ...cur, on:true, settled: true } };
          return prev;
        });
      });
    } else {
      subs.current[t.id]?.close?.();
      subs.current[t.id] = null;
    }
  }
  function deepLinkFor(t:any){ return `satsarcade://admin?tournament=${t.id}`; }
  async function copyLink(t:any){ const link = deepLinkFor(t); try { await Clipboard.setStringAsync(link); toast.show('Link copied'); } catch { toast.show('Copy failed'); } }
  async function shareLink(t:any){ const link = deepLinkFor(t); try { await Share.share({ message: link }); toast.show('Share sheet opened'); } catch { toast.show('Share failed'); } }
  const [qrFor, setQrFor] = React.useState<string|null>(null);
  React.useEffect(()=>()=>{ Object.values(subs.current||{}).forEach((h:any)=>{ try { h.close(); } catch {} }); }, []);

  if (isLoading) return <NeonBackground><NeonHeader title="Admin" onBack={()=>navigation.goBack()} />
        <View style={{ margin: 16, padding: 12, borderRadius: 12, backgroundColor: '#0F1629', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' }}>
          <Text style={{ color:'#9BB1D4', marginBottom: 6 }}>EULA Acceptance</Text>
          <Text style={{ color:'#E8F1FF' }}>acceptedEULA_v2: {String(eulaAccepted)}</Text>
          <Text style={{ color:'#E8F1FF' }}>acceptedAt: {eulaAt ? new Date(Number(eulaAt)).toLocaleString() : '—'}</Text>
        </View><View style={{ padding:20 }}><Text style={{ color:'#9ef' }}>Loading…</Text></View></NeonBackground>;

  return (
    <NeonBackground>
      <NeonHeader title="Admin" subtitle="neon ui" onBack={()=>navigation.goBack()} />
      <ScrollView style={{ padding:20 }}>
        <View style={{ padding:12, backgroundColor:'#0b1220', borderRadius:8, marginBottom:12, borderWidth:1, borderColor:'#00E5FF22' }}>
          <Text style={{ color:'#0ff', fontWeight:'600' }}>Price State</Text>
          <Text style={{ color:'#9ef' }}>satsPerSOL: {priceState?.lastSatsPerSOL ?? '—'} • source: {priceState?.lastSource || '—'} • at: {priceState?.lastAt ? new Date(priceState.lastAt).toLocaleString() : '—'}</Text>
          <View style={{ flexDirection:'row', flexWrap:'wrap', marginTop:8 }}>
            <NeonButton onPress={refreshPrice}>Refresh Price Now</NeonButton>
          </View>
        </View>

        <FlatList data={data||[]} keyExtractor={(x:any)=>x.id} renderItem={({item})=> {
          const L = live[item.id] || {};
          const link = deepLinkFor(item);
          return (
          <View style={{ paddingVertical:8, borderBottomWidth:1, borderColor:'#0b1220' }}>
            <Text style={{ color:'#E6F6FF', fontWeight:'700' }}>{item.title}</Text>
            <Text style={{ color:'#9ef' }}>Status: {item.status} • Mode: {item.payoutMode} • sats/SOL: {item.satsPerSOL || 0}</Text>
            <View style={{ flexDirection:'row', alignItems:'center', marginTop:6, flexWrap:'wrap' }}>
              <Text style={{ color:'#9ef', marginRight:8 }}>Allow Sats</Text>
              <Switch value={!!item.allowSats} onValueChange={(v)=>updateConfig(item, { allowSats: v })} />
              <Text style={{ color:'#9ef', marginLeft:12, marginRight:8 }}>Allow SOL</Text>
              <Switch value={!!item.allowSol} onValueChange={(v)=>updateConfig(item, { allowSol: v })} />
            </View>
            <View style={{ flexDirection:'row', flexWrap:'wrap', marginTop:8 }}>
              <NeonButton onPress={()=>updateConfig(item, { payoutMode: 'SEPARATE' })}>SEPARATE</NeonButton>
              <NeonButton onPress={()=>updateConfig(item, { payoutMode: 'UNIFIED' })}>UNIFIED</NeonButton>
              <NeonButton onPress={()=>settle(item)}>Settle</NeonButton>
              <NeonButton onPress={()=>toggleLive(item, !L.on)}>{L.on ? 'Live: ON' : 'Live: OFF'}</NeonButton>
              <NeonButton onPress={()=>copyLink(item)}>Copy Link</NeonButton>
              <NeonButton onPress={()=>shareLink(item)}>Share…</NeonButton>
              <NeonButton onPress={()=>setQrFor(link)}>QR</NeonButton>
            </View>
            <View style={{ flexDirection:'row', marginTop:6, alignItems:'center' }}>
              <Text style={{ color:'#9ef', marginRight:8 }}>Set sats/SOL:</Text>
              <TextInput placeholder="5000000" placeholderTextColor="#6b7280" keyboardType="numeric" onSubmitEditing={(e)=>{
                const v = parseInt(e.nativeEvent.text || '0', 10);
                if (!isFinite(v) || v<=0) { return; }
                updateConfig(item, { satsPerSOL: v });
              }} style={{ borderWidth:1, borderColor:'#00E5FF44', backgroundColor:'#06101e', color:'#fff', padding:8, borderRadius:8, minWidth:140 }} />
            </View>

            {L.on && (
              <View style={{ marginTop:8, padding:8, backgroundColor:'#0b1220', borderRadius:8, borderWidth:1, borderColor:'#00E5FF22' }}>
                <Text style={{ color:'#0ff', fontWeight:'600' }}>Live</Text>
                <Text style={{ color:'#9ef' }}>Pools: {item.prizePoolSat||0}→{L.poolSat||0} sats • {(item.prizePoolSolLamports||0)/1_000_000_000}→{L.poolSol||0} SOL</Text>
                <Text style={{ color:'#9ef', marginTop:4 }}>Top (auto-updating)</Text>
                {(L.top||[]).slice(0,5).map((e:any, i:number)=> <Text key={i} style={{ color:'#fff' }}>{i+1}. {String(e.userId).slice(0,6)}… — {e.score}</Text>)}
                {L.settled && <Text style={{ color:'#0f0', marginTop:6 }}>Settled ✅</Text>}
              </View>
            )}
          </View>
        )}} />
      </ScrollView>

      <DeepLinkQRModal visible={!!qrFor} link={qrFor||''} onClose={()=>setQrFor(null)} />
    </NeonBackground>
  );
}
