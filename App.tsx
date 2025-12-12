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
import RecieptScreen from './src/screens/RecieptScreen';

const Stack = createStackNavigator();

const App = () => {
  const [token, setToken] = useState<null | string | undefined>(
    storage.getString('token'),
  );

  useEffect(() => {
    const unsubscribe = storage.addOnValueChangedListener(changedKey => {
      if (changedKey === 'token') {
        setToken(storage.getString('token'));
      } else {
        setToken(null);
      }
    });

    return () => unsubscribe.remove();
  }, []);

  return (
    <GestureHandlerRootView>
      <NavigationContainer>
        <Stack.Navigator
          // initialRouteName="RecieptScreen"
          screenOptions={{
            headerShown: false,
          }}
        >
          {token ? (
            <>
              <Stack.Screen name="Dashboard" component={DashboardScreen} />
              <Stack.Screen name="RecieptScreen" component={RecieptScreen} />
            </>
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
