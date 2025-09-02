import React from 'react';
import { Modal, View, Text, TouchableOpacity, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useQuery } from '@tanstack/react-query';
import { listTournaments } from '../lib/api';
import { PINNED_KEY } from '../lib/useAuth';
import { useToast } from './Toast';
import { NeonButton, ACCENT } from './Neon';

export default function WidgetSettingsModal({ visible, onClose, onSaved }: { visible: boolean, onClose: ()=>void, onSaved: ()=>void }){
  const toast = useToast();
  const { data } = useQuery({ queryKey:['tournaments'], queryFn: listTournaments });
  const [selected, setSelected] = React.useState<string|null>(null);
  React.useEffect(()=>{ if (visible) setSelected(null); }, [visible]);
  async function save(){
    try {
      if (selected) { await AsyncStorage.setItem(PINNED_KEY, selected); toast.show('Pinned to Home'); }
      else { await AsyncStorage.removeItem(PINNED_KEY); toast.show('Using Auto (next open)'); }
    } catch { toast.show('Save failed'); }
    onSaved();
    onClose();
  }
  if (!visible) return null;
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={{ flex:1, backgroundColor:'rgba(0,0,0,0.7)', padding: 16, justifyContent:'center', alignItems:'center' }}>
        <View style={{ backgroundColor:'#0b1220', borderRadius:12, padding:16, borderWidth:1, borderColor: ACCENT+'22', width:'92%' }}>
          <Text style={{ color: ACCENT, fontWeight:'700', fontSize:18, marginBottom:8, textShadowColor: ACCENT, textShadowRadius: 8 }}>Leaderboard Widget</Text>
          <Text style={{ color:'#9ef', marginBottom:8 }}>Pin a tournament to Home, or use Auto (next open).</Text>
          <TouchableOpacity onPress={()=>setSelected(null)} style={{ padding:10, backgroundColor: selected===null ? '#081326' : 'transparent', borderRadius:8, borderWidth:1, borderColor: selected===null ? ACCENT : '#1f2937' }}>
            <Text style={{ color:'#E6F6FF' }}>Auto (next open)</Text>
          </TouchableOpacity>
          <FlatList style={{ marginTop:8, maxHeight:260 }} data={data||[]} keyExtractor={(x:any)=>x.id} renderItem={({item})=> (
            <TouchableOpacity onPress={()=>setSelected(item.id)} style={{ padding:10, backgroundColor: selected===item.id ? '#081326' : 'transparent', borderRadius:8, borderWidth:1, borderColor: selected===item.id ? ACCENT : '#1f2937', marginTop:6 }}>
              <Text style={{ color:'#E6F6FF' }}>{item.title} — <Text style={{ color:'#9ef' }}>{item.status}</Text></Text>
            </TouchableOpacity>
          )} />
          <View style={{ flexDirection:'row', marginTop:12, justifyContent:'flex-end', flexWrap:'wrap' }}>
            <NeonButton onPress={onClose}>Cancel</NeonButton>
            <NeonButton onPress={save}>Save</NeonButton>
          </View>
        </View>
      </View>
    </Modal>
  );
}
