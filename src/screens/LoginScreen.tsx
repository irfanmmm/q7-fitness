import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Input from '../components/Input';
import { colors } from '../utils/colors';
import { hp, wp } from '../utils/sizes';
import Button from '../components/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useAxios } from '../hooks/useAxios';
import { storage } from '../utils/storage';
import { decript } from '../utils/decript';

const LoginScreen = () => {
  const navigation = useNavigation();
  const { fetchData, loading } = useAxios();
  const [error, setError] = useState('');
  const [input, setInput] = useState({
    //  fullName: '',
    mobile: '',
    //  mobile: '',
    password: '',
  });

  const handleLogin = async () => {
    const hasEmpty = Object.values(input).some(value => value.trim() === '');

    // if (hasEmpty) {
    //   setError('Please fill all fields');
    //   return;
    // }

    console.log(input, 'inputinput');
    const response = await fetchData({
      url: `auth/login`,
      method: 'POST',
      data: input.mobile.includes('@')
        ? { email: input.mobile, password: input.password }
        : { mobile: input.mobile, password: input.password },
    });

    if (response?.token) {
      const dec = decript(response.token);
      storage.set('user-data', JSON.stringify(dec));
      storage.set('token', response.token);

      //navigation.navigate("Dashboard")
      navigation.reset({
        index: 0,
        routes: [{ name: 'Dashboard' as never }],
      });
    }

    console.log(response, 'wertyui');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Log In</Text>

        <Input
          placeholder="Phone / Email"
          error={error}
          onChangeText={text => {
            setInput(prev => ({ ...prev, mobile: text })), setError('');
          }}
        />
        <Input
          placeholder="Password"
          error={error}
          onChangeText={text => {
            setInput(prev => ({ ...prev, password: text })), setError('');
          }}
        />

        {/* {error && (
          <Text
            style={{ fontSize: wp(4), color: '#FF3D00', marginBottom: wp(6) }}
          >
            {error}
          </Text>
        )} */}

        <Button disabled={loading} title={!loading ? "Login" : "Loading..."} onPress={!loading ? handleLogin : ()=>{}} />

        {/* <TouchableOpacity
          style={styles.forgotPassword}
          onPress={() => navigation.navigate('Signup')}
        >
          <Text style={styles.signupText}>Forgot Password?</Text>
        </TouchableOpacity> */}

        <TouchableOpacity
          style={styles.signupLink}

          onPress={() => navigation.navigate('Signup')}
        >
          <Text style={styles.signupText}>
            Don't have an account?{' '}
            <Text style={styles.signupTextBold}>Sign Up</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: wp(10),
    fontWeight: 'bold',
    marginBottom: wp(8),
    textAlign: 'center',
    color: colors.purewhite,
  },

  toggleText: {
    fontWeight: '600',
  },

  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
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

export default LoginScreen;
