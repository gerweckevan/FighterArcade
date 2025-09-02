import React, { createContext, useContext, useRef, useState } from 'react';
import { Animated, Easing, View, Text, StyleSheet, PanResponder, Dimensions, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
const ACCENT = (global as any).expo?.manifest?.extra?.ACCENT_HEX || '#00E5FF';
type ToastMsg = { id: number, text: string };
type Ctx = { show: (text: string) => void };
const ToastCtx = createContext<Ctx>({ show: () => {} });
export function useToast(){ return useContext(ToastCtx); }
function NeonCard({ children }: { children: any }){
  return (
    <View style={styles.glowWrap}>
      <LinearGradient colors={[ACCENT+'22', ACCENT+'55', ACCENT+'22']} start={{ x:0, y:0 }} end={{ x:1, y:1 }} style={styles.neonEdge} />
      <View style={styles.toastInner}>{children}</View>
    </View>
  );
}
function ToastItem({ text, onDone, index }: { text: string, onDone: ()=>void, index: number }){
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const timer = useRef<any>(null);
  React.useEffect(()=>{
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true, easing: Easing.out(Easing.quad) }),
      Animated.timing(translateY, { toValue: 0, duration: 200, useNativeDriver: true, easing: Easing.out(Easing.quad) }),
    ]).start();
    timer.current = setTimeout(()=>dismiss(), 2400);
    return ()=> clearTimeout(timer.current);
  }, []);
  function dismiss(){
    Animated.parallel([
      Animated.timing(opacity, { toValue: 0, duration: 160, useNativeDriver: true, easing: Easing.in(Easing.quad) }),
      Animated.timing(translateY, { toValue: 20, duration: 160, useNativeDriver: true, easing: Easing.in(Easing.quad) }),
    ]).start(onDone);
  }
  const width = Dimensions.get('window').width;
  const responder = PanResponder.create({
    onStartShouldSetPanResponder: ()=> true,
    onPanResponderMove: (_e, g)=>{ translateX.setValue(g.dx); opacity.setValue(Math.max(0, 1 - Math.abs(g.dx)/(width*0.6))); },
    onPanResponderRelease: (_e, g)=>{
      if (Math.abs(g.dx) > 60) Animated.timing(translateX, { toValue: Math.sign(g.dx) * (width), duration: 180, useNativeDriver: true }).start(onDone);
      else Animated.parallel([ Animated.timing(translateX, { toValue: 0, duration: 160, useNativeDriver: true }), Animated.timing(opacity, { toValue: 1, duration: 160, useNativeDriver: true }) ]).start();
    }
  });
  return (
    <Animated.View {...responder.panHandlers} style={[styles.toastWrap, { transform:[{ translateY }, { translateX }], opacity, bottom: index * 64 }]}>
      <NeonCard><Text style={styles.text}>{text}</Text></NeonCard>
    </Animated.View>
  );
}
export function ToastProvider({ children }: { children: any }){
  const [queue, setQueue] = useState<ToastMsg[]>([]);
  const idRef = useRef(1);
  function show(text: string){ const id = idRef.current++; setQueue((q)=>[{ id, text }, ...q].slice(0,4)); }
  function remove(id: number){ setQueue((q)=> q.filter(t=>t.id !== id)); }
  return (
    <ToastCtx.Provider value={{ show }}>
      <View style={{ flex:1 }}>{children}</View>
      <View pointerEvents="box-none" style={styles.stack}>
        {queue.map((t, i)=>(<ToastItem key={t.id} text={t.text} onDone={()=>remove(t.id)} index={i} />))}
      </View>
    </ToastCtx.Provider>
  );
}
const styles = StyleSheet.create({
  stack: { position:'absolute', left:0, right:0, bottom:40, alignItems:'center' },
  toastWrap: { position:'absolute' },
  glowWrap: { borderRadius:16, padding:1.5, shadowColor: ACCENT, shadowOpacity: 0.9, shadowRadius: 18, shadowOffset: { width: 0, height: 0 }, ...Platform.select({ android: { elevation: 12 } }) },
  neonEdge: { position:'absolute', top:0, left:0, right:0, bottom:0, borderRadius:16, opacity: 0.75 },
  toastInner: { backgroundColor:'#0a0f1c', borderRadius:16, paddingVertical:12, paddingHorizontal:16, borderWidth:1, borderColor: ACCENT },
  text: { color:'#E6F6FF', textShadowColor: ACCENT, textShadowRadius: 8, textShadowOffset: { width: 0, height: 0 } }
});
