import React from 'react';
import * as Linking from 'expo-linking';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Login from './screens/Login';
import Home from './screens/Home';
import Tournaments from './screens/Tournaments';
import TournamentLobby from './screens/TournamentLobby';
import FinalFighter from './screens/FinalFighter';
import AdminPanel from './screens/AdminPanel';
import Terms from './screens/Terms';
import Privacy from './screens/Privacy';
import EULA from './screens/EULA';
import { ToastProvider } from './components/Toast';

const Stack = createNativeStackNavigator();
const qc = new QueryClient();
const prefix = Linking.createURL('/');
const linking = { prefixes: ['satsarcade://', prefix], config: { screens: { Admin: 'admin' } } };

export default function App(){
  return (
    <ToastProvider>
      <QueryClientProvider client={qc}>
        <NavigationContainer linking={linking} fallback={<></>}>
          <Stack.Navigator initialRouteName={accepted ? (acceptedEula ? 'Login' : 'EULA') : 'Terms' } screenOptions={{ headerShown:false }}>
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="Tournaments" component={Tournaments} />
            <Stack.Screen name="Lobby" component={TournamentLobby} />
            <Stack.Screen name="FinalFighter" component={FinalFighter} />
            <Stack.Screen name="Admin" component={AdminPanel} />
            <Stack.Screen name="Terms" component={Terms} />
              <Stack.Screen name="Privacy" component={Privacy} />
              <Stack.Screen name="EULA" component={EULA} />
              </Stack.Navigator>
        </NavigationContainer>
      </QueryClientProvider>
    </ToastProvider>
  );
}
