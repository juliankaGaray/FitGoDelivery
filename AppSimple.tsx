import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreenClean } from './src/presentation/views/home/HomeClean';
import { RegisterScreenClean } from './src/presentation/views/register/RegisterClean';

export type RootStackParamList = {
  HomeScreen: undefined;
  RegisterScreen: undefined;
  DashboardScreen: undefined;
}

const Stack = createNativeStackNavigator<RootStackParamList>();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="HomeScreen"
          component={HomeScreenClean}
        />
        <Stack.Screen
          name="RegisterScreen"
          component={RegisterScreenClean}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
