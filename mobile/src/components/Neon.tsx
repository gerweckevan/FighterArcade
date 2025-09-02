import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
export const ACCENT = (global as any).expo?.manifest?.extra?.ACCENT_HEX || '#00E5FF';
export function NeonHeader({ title, subtitle, onBack, right }: { title: string; subtitle?: string; onBack?: ()=>void; right?: React.ReactNode }){
  return (
    <View style={styles.headerWrap}>
      <LinearGradient colors={[ACCENT+'22', 'transparent']} start={{x:0,y:0}} end={{x:1,y:0}} style={StyleSheet.absoluteFillObject} />
      <View style={styles.headerRow}>
        <View style={{ width:64 }}>{onBack ? (<TouchableOpacity onPress={onBack} style={styles.backBtn}><Text style={[styles.backText, glowText]}>‹ Back</Text></TouchableOpacity>) : null}</View>
        <View style={{ flex:1, alignItems:'center' }}><Text style={[styles.title, glowText]} numberOfLines={1}>{title}</Text>{subtitle ? <Text style={[styles.subtitle, { color: ACCENT }]}>{subtitle}</Text> : null}</View>
        <View style={{ width:64, alignItems:'flex-end' }}>{right}</View>
      </View>
      <View style={styles.headerLine} />
    </View>
  );
}
export function NeonButton({ children, onPress, style }: { children: React.ReactNode; onPress?: ()=>void; style?: any }){
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={[styles.btnWrap, style]}>
      <LinearGradient colors={['transparent', ACCENT+'22']} start={{x:0,y:0}} end={{x:1,y:1}} style={StyleSheet.absoluteFillObject} />
      <View style={styles.btnInner}><Text style={[styles.btnText, glowText]}>{children as any}</Text></View>
    </TouchableOpacity>
  );
}
const glowText = { textShadowColor: ACCENT, textShadowRadius: 8, textShadowOffset: { width: 0, height: 0 } };
const styles = StyleSheet.create({
  headerWrap: { paddingTop: 14, paddingBottom: 10, paddingHorizontal: 12, backgroundColor: 'rgba(0,0,0,0.35)', borderBottomWidth: 1, borderBottomColor: ACCENT, shadowColor: ACCENT, shadowOpacity: 0.4, shadowRadius: 24, shadowOffset: { width: 0, height: 8 }, ...Platform.select({ android: { elevation: 8 } }) },
  headerRow: { flexDirection:'row', alignItems:'center' },
  title: { color:'#E6F6FF', fontSize:16, fontWeight:'700' },
  subtitle: { fontSize:12, marginTop: 2 },
  backBtn: { paddingVertical: 6, paddingHorizontal: 8, borderWidth: 1, borderColor: ACCENT, borderRadius: 10, backgroundColor:'#0a0f1c' },
  backText: { color: ACCENT, fontSize:12 },
  headerLine: { position:'absolute', bottom: -1, left:0, right:0, height:2, backgroundColor:'transparent', shadowColor: ACCENT, shadowOpacity: 0.9, shadowRadius: 6 },
  btnWrap: { position:'relative', borderColor: ACCENT, borderWidth: 1, borderRadius: 12, padding: 1, backgroundColor:'#081326', marginRight:8, marginBottom:8, shadowColor: ACCENT, shadowOpacity: 0.6, shadowRadius: 16, shadowOffset: { width: 0, height: 0 }, ...Platform.select({ android: { elevation: 6 } }) },
  btnInner: { paddingVertical: 10, paddingHorizontal: 14, backgroundColor: '#0a0f1c', borderRadius: 11 },
  btnText: { color: ACCENT, fontWeight:'600' }
});
