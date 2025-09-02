import React from 'react';
import { Modal, View, Text } from 'react-native';
import { NeonButton, ACCENT } from './Neon';
export default function InvoiceModal({ visible, bolt11, onClose }: any){
  if (!visible) return null;
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={{ flex:1, backgroundColor:'rgba(0,0,0,0.7)', padding: 16, justifyContent:'center', alignItems:'center' }}>
        <View style={{ backgroundColor:'#0b1220', borderRadius:12, padding:16, alignItems:'center', borderWidth:1, borderColor: ACCENT+'22', width:'90%' }}>
          <Text style={{ color: ACCENT, fontWeight:'700', fontSize:18, marginBottom:8, textShadowColor: ACCENT, textShadowRadius: 8 }}>Lightning Invoice</Text>
          <Text style={{ color:'#9ef', textAlign:'center' }}>{(bolt11||'').slice(0,64)}…</Text>
          <View style={{ flexDirection:'row', marginTop:12 }}>
            <NeonButton onPress={onClose}>Close</NeonButton>
          </View>
        </View>
      </View>
    </Modal>
  );
}
