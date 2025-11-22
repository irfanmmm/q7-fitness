import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { colors } from '../utils/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import { hp, wp } from '../utils/sizes';
import { useNavigation } from '@react-navigation/native';

const WelcomeScreen = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.topConatiner}>
        <Image source={require('../assets/images/Vector.png')} />
      </View>
      <View style={styles.bottomConatiner}>
        <Text style={styles.title}>{'Welcome\nto FitooZone'}</Text>
        <Text style={styles.diescription}>
          FitooZone has workouts on demand that you can find based on how much
          time you have
        </Text>
        <Button
          title="Get Started"
          onPress={() => navigation.navigate('Signup' as never)}
        />
        <TouchableOpacity
          style={styles.signupLink}
          onPress={() => navigation.navigate('Login' as never)}
        >
          <Text style={styles.signupText}>
            Do you have a account?{' '}
            <Text style={styles.signupTextBold}>Login</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  topConatiner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.input_bg,
  },
  bottomConatiner: {
    flex: 1.1,
    backgroundColor: 'black',
    borderTopEndRadius: wp(4),
    borderTopStartRadius: wp(4),
    position: 'relative',
    top: -wp(2),
    justifyContent: 'center',
    // alignItems: 'center',
    paddingHorizontal: wp(6),
  },
  title: {
    textAlign: 'center',
    color: colors.text_white,
    fontWeight: '800',
    fontSize: wp(8),
    marginBottom: wp(2),
    lineHeight: wp(10),
  },
  diescription: {
    textAlign: 'center',
    color: colors.text_white,
    // fontWeight:"700",
    fontSize: wp(4),
    marginBottom: wp(30),
  },
  signupLink: {
    position: 'absolute',
    bottom: hp(4),
    left: wp(100 / 4),
    alignItems: 'center',
  },
  forgotPassword: {
    marginTop: wp(4),
  },
  signupText: {
    color: colors.text_white,
    fontSize: wp(4),
    textAlign: 'center',
  },
  signupTextBold: {
    color: colors.purple_text,
    fontWeight: '600',
  },
});
