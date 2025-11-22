import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  Pressable,
} from 'react-native';
import { wp } from '../utils/sizes';
import { colors } from '../utils/colors';
import { storage } from '../utils/storage';
import { useNavigation } from '@react-navigation/native';

const Header = ({ username }: { username: string }) => {
  const navigation = useNavigation();
  const handleLogout = () => {
    storage.clearAll();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' as never }],
    });
  };
  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <Text style={styles.username}>{username}</Text>
      </View>
      <TouchableOpacity style={styles.notificationButton}>
        <Pressable
          onPress={handleLogout}
          style={{
            position: 'relative',
          }}
        >
          <Image source={require('../assets/images/bg.png')} />
          <Image
            source={require('../assets/images/Notification.png')}
            style={{
              position: 'absolute',
              top: wp(3),
              left: wp(3),
            }}
          />
        </Pressable>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp(6),
    backgroundColor: colors.bg,
    marginTop: wp(6),
  },
  leftSection: {
    flex: 1,
  },
  username: {
    fontSize: wp(6),
    fontWeight: 'bold',
    color: colors.text_white,
  },
  notificationButton: {
    // padding: 8,
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#FF3B30',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
});

export default Header;
