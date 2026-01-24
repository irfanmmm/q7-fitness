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
import { ToastProvider } from 'react-native-toast-notifications';
import { wp } from './src/utils/sizes';
import { AppTabs } from './src/screens/tab/TabConfig';
import ProfileScreen from './src/screens/tab/ProfileScreen';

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
      <ToastProvider
        animationDuration={1000}
        placement="bottom"
        successColor="#191C21"
        dangerColor="red"
        duration={1600}
        warningColor="#FFC745"
        offsetBottom={140}
        style={{
          width: wp(90),
          alignSelf: 'center',
          borderRadius: wp(5),
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
        }}
        textStyle={{ fontSize: wp(3.5) }}
      >
        <NavigationContainer>
          <Stack.Navigator
            // initialRouteName="RecieptScreen"
            screenOptions={{
              headerShown: false,
            }}
          >
            {token ? (
              <>
                <Stack.Screen name="Dashboard" component={AppTabs} />
                <Stack.Screen name="RecieptScreen" component={RecieptScreen} />
              </>
            ) : (
              <>
                <Stack.Screen name="WelcomeScreen" component={WelcomeScreen} />
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Signup" component={SignupScreen} />
              </>
            )}
            <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </ToastProvider>
    </GestureHandlerRootView>
  );
};




export default App;
