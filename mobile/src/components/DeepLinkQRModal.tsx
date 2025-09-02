import React, { useRef } from 'react';
import { Modal, View, Text } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { useToast } from './Toast';
import { NeonButton, ACCENT } from './Neon';

export default function DeepLinkQRModal({ visible, link, onClose }: { visible: boolean, link: string, onClose: ()=>void }){
  const toast = useToast();
  const qrRef = useRef<any>(null);
  if (!visible) return null;
  async function share(){
    try {
      const dataUrl: string = await new Promise((resolve, reject)=>{ try { qrRef.current?.toDataURL((d:string)=>resolve(d)); } catch (e){ reject(e); } });
      const path = FileSystem.cacheDirectory + `solanafighter-qr.png`;
      await FileSystem.writeAsStringAsync(path, dataUrl, { encoding: FileSystem.EncodingType.Base64 });
      if (await Sharing.isAvailableAsync()) { await Sharing.shareAsync(path, { mimeType: 'image/png', dialogTitle: 'Share QR' }); toast.show('Share sheet opened'); }
      else { toast.show('Sharing not available'); }
    } catch { toast.show('Share failed'); }
  }
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={{ flex:1, backgroundColor:'rgba(0,0,0,0.7)', padding: 16, justifyContent:'center', alignItems:'center' }}>
        <View style={{ backgroundColor:'#0b1220', borderRadius:12, padding:16, alignItems:'center', borderWidth:1, borderColor: ACCENT+'22', width:'90%' }}>
          <Text style={{ color: ACCENT, fontWeight:'700', fontSize:18, marginBottom:8, textShadowColor: ACCENT, textShadowRadius: 8 }}>Admin Deep Link</Text>
          <View style={{ backgroundColor:'#fff', padding:10, borderRadius:12 }}>
            <QRCode value={link} size={220} getRef={(c:any)=> (qrRef.current = c)} />
          </View>
          <Text style={{ color:'#9ef', marginTop:8, maxWidth:280, textAlign:'center' }}>{link}</Text>
          <View style={{ flexDirection:'row', marginTop:12 }}>
            <NeonButton onPress={share}>Share QR</NeonButton>
            <NeonButton onPress={onClose}>Close</NeonButton>
          </View>
        </View>
      </View>
    </Modal>
  );
}
