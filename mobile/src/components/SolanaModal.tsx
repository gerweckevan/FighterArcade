import React, { useState } from 'react';
import { Modal, View, Text, TextInput } from 'react-native';
import { NeonButton, ACCENT } from './Neon';
export default function SolanaModal({ visible, treasury, lamports, onClose, onConfirm }: any){
  const [sig, setSig] = useState('');
  if (!visible) return null;
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={{ flex:1, backgroundColor:'rgba(0,0,0,0.7)', padding: 16, justifyContent:'center', alignItems:'center' }}>
        <View style={{ backgroundColor:'#0b1220', borderRadius:12, padding:16, alignItems:'center', borderWidth:1, borderColor: ACCENT+'22', width:'90%' }}>
          <Text style={{ color: ACCENT, fontWeight:'700', fontSize:18, marginBottom:8, textShadowColor: ACCENT, textShadowRadius: 8 }}>SOL Buy-in</Text>
          <Text style={{ color:'#9ef' }}>Treasury: {String(treasury||'').slice(0,6)}…{String(treasury||'').slice(-6)}</Text>
          <Text style={{ color:'#9ef' }}>Amount: {(lamports||0)/1_000_000_000} SOL</Text>
          <TextInput placeholder="Paste signature" placeholderTextColor="#6b7280" value={sig} onChangeText={setSig} style={{ width:'100%', borderWidth:1, borderColor: ACCENT+'44', backgroundColor:'#06101e', color:'#fff', padding:10, borderRadius:8, marginTop:8 }} />
          <View style={{ flexDirection:'row', marginTop:12 }}>
            <NeonButton onPress={()=>onConfirm(sig)}>Confirm</NeonButton>
            <NeonButton onPress={onClose}>Close</NeonButton>
          </View>
        </View>
      </View>
    </Modal>
  );
}
