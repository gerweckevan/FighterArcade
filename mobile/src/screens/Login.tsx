import React, { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import { useAuth } from '../lib/useAuth';
import { NeonHeader, NeonButton } from '../components/Neon';
import NeonBackground from '../components/NeonBackground';

export default function Login({ navigation }: any){
  const { user, signIn } = useAuth();
  const [email, setEmail] = useState('');
  if(user) navigation.replace('Home');
  return (
    <NeonBackground>
      <NeonHeader title="Sign In" subtitle="magic link" />
      <View style={{ padding:20, gap:12 }}>
        <Text style={{ color:'#9ef' }}>Email</Text>
        <TextInput placeholder="me@example.com" placeholderTextColor="#6b7280" value={email} onChangeText={setEmail} style={{ borderWidth:1, borderColor:'#00E5FF', color:'#fff', padding:10, borderRadius:12, backgroundColor:'#0a0f1c' }} />
        <NeonButton onPress={()=>signIn(email)}>Send Magic Link</NeonButton>
      </View>
    </NeonBackground>
  );
}
