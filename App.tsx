import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import DashboardScreen from './src/screens/DashboardScreen';
// import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import WelcomeScreen from './src/screens/WelcomeScreen';
import { storage } from './src/utils/storage';

const Stack = createStackNavigator();

const App = () => {
  const [token, setToken] = useState(storage.getString('token'));

  useEffect(() => {
    const unsubscribe = storage.addOnValueChangedListener(changedKey => {
      if (changedKey === 'token') {
        setToken(storage.getString('token'));
      }
    });

    return () => unsubscribe.remove();
  }, []);

  return (
    <GestureHandlerRootView>
      <NavigationContainer>
        <Stack.Navigator
          // initialRouteName="WelcomeScreen"
          screenOptions={{
            headerShown: false,
          }}
        >
          {token ? (
            <Stack.Screen name="Dashboard" component={DashboardScreen} />
          ) : (
            <>
              <Stack.Screen name="WelcomeScreen" component={WelcomeScreen} />
              <Stack.Screen name="Login" component={LoginScreen} />
              <Stack.Screen name="Signup" component={SignupScreen} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
};

export default App;
