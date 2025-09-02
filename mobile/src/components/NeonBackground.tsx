import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';

export default function NeonBackground({ children }: { children: React.ReactNode }){
  return (
    <View style={{ flex:1, backgroundColor:'#040916' }}>
      <StatusBar style="light" translucent backgroundColor="transparent" />
      <LinearGradient
        colors={["#031025", "#081327", "#040916"]}
        start={{ x: 0.1, y: 0.9 }}
        end={{ x: 0.8, y: 0.1 }}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFillObject}
      />
      {children}
    </View>
  );
}
