import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { listTournaments } from '../lib/api';
import { useQuery } from '@tanstack/react-query';
import { NeonHeader, NeonButton } from '../components/Neon';
import NeonBackground from '../components/NeonBackground';

export default function Tournaments({ navigation }: any){
  const { data, isLoading } = useQuery({ queryKey:['tournaments'], queryFn: listTournaments });
  return (
    <NeonBackground>
      <NeonHeader title="Tournaments" onBack={()=>navigation.goBack()} />
      <View style={{ padding:20 }}>
        {isLoading && <Text style={{ color:'#9ef' }}>Loading…</Text>}
        <FlatList data={data||[]} keyExtractor={(x:any)=>x.id} renderItem={({item})=> (
          <View style={{ paddingVertical:10, borderBottomWidth:1, borderColor:'#0b1220' }}>
            <Text style={{ color:'#E6F6FF', fontWeight:'600' }}>{item.title} • {item.status}</Text>
            <Text style={{ color:'#9ef' }}>Starts: {new Date(item.startsAt).toLocaleString()} • Ends: {new Date(item.endsAt).toLocaleString()}</Text>
            <Text style={{ color:'#9ef' }}>Pools: {item.prizePoolSat||0} sats • {(item.prizePoolSolLamports||0)/1_000_000_000} SOL</Text>
            <View style={{ flexDirection:'row', flexWrap:'wrap', marginTop:8 }}>
              <NeonButton onPress={()=>navigation.navigate('Lobby', { id: item.id })}>Open Lobby</NeonButton>
              <NeonButton onPress={()=>navigation.navigate('FinalFighter', { tournamentId: item.id, title: item.title })}>Play FinalFighter</NeonButton>
            </View>
          </View>
        )} />
      </View>
    </NeonBackground>
  );
}
