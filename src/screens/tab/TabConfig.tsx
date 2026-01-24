import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, Pressable } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import Info from 'react-native-vector-icons/Ionicons';

import DashboardScreen from '../DashboardScreen';
import ProfileScreen from './ProfileScreen';
import Video from './Video';
import VideoTabButton from './VideoTabButton';

import { colors } from '../../utils/colors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Tab = createBottomTabNavigator();
export const TAB_BUTTON_WIDTH = 70;

export function AppTabs() {
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
     screenOptions={{
    headerShown: false,
    tabBarShowLabel: false,
    tabBarStyle: {...styles.tabBar,paddingBottom: insets.bottom},
    tabBarItemStyle: styles.tabBarItem,   // ✅ ADD THIS
  }}
    >
      {/* HOME */}
      <Tab.Screen
        name="Home"
        component={DashboardScreen}
        options={{
          tabBarButton: props => (
            <Pressable
              onPress={props.onPress}
              style={styles.tabButton}
            >
              <Entypo
                name="home"
                size={30}
                color={
                  props['aria-selected']
                    ? colors.purple_text
                    : colors.text_white
                }
              />
            </Pressable>
          ),
        }}
      />

      {/* VIDEO */}
      <Tab.Screen
        name="Video"
        component={Video}
        options={{
          tabBarButton: props => (
            <VideoTabButton
              {...props}
              isSelected={props['aria-selected']}
              style={styles.tabButton}
            />
          ),
        }}
      />

      {/* PROFILE */}
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarButton: props => (
            <Pressable
              onPress={props.onPress}
              style={styles.tabButton}
            >
              <Info
                name="information-circle"
                size={30}
                color={
                  props['aria-selected']
                    ? colors.purple_text
                    : colors.text_white
                }
              />
            </Pressable>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    // position: 'absolute',
    
    // marginHorizontal: 20,
    backgroundColor: "#2D3450",
    // borderRadius: 36,
    // height: 60,
    borderTopWidth: 0,

    // ✅ IMPORTANT
    alignItems: 'center',
    justifyContent: 'center',
  },

  tabBarItem: {
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },

  tabButton: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

