import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
const supabase = createClient(process.env.EXPO_PUBLIC_SUPABASE_URL as string, process.env.EXPO_PUBLIC_SUPABASE_ANON as string, { auth: { storage: AsyncStorage as any, autoRefreshToken: true, persistSession: true, detectSessionInUrl: false } });
export function useAuth(){ const [session, setSession] = useState<any>(null); useEffect(()=>{ supabase.auth.getSession().then(({data})=>setSession(data.session)); const { data:sub } = supabase.auth.onAuthStateChange((_e,s)=>setSession(s)); return ()=>sub.subscription.unsubscribe(); },[]); return { session, user: session?.user, signIn:(email:string)=>supabase.auth.signInWithOtp({email}), signOut:()=>supabase.auth.signOut() }; }
export const isAdmin = (user:any)=>{ const ADMIN_UID = (global as any).expo?.manifest?.extra?.ADMIN_UID; return !!user && !!ADMIN_UID && user.id === ADMIN_UID; };
export const PINNED_KEY = 'pinnedTournamentId';
