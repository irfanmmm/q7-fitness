import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import Input from '../components/Input';
import { colors } from '../utils/colors';
import { hp, wp } from '../utils/sizes';
import Button from '../components/Button';
import { useAxios } from '../hooks/useAxios';
import { storage } from '../utils/storage';
import { useNavigation } from '@react-navigation/native';
import { decript } from '../utils/decript';

const SignupScreen = () => {
  const navigation = useNavigation();
  const { fetchData, loading } = useAxios();
  const [error, setError] = useState('');
  const [input, setInput] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
  });

  const handleLogin = async () => {
    const hasEmpty = Object.values(input).some(value => value.trim() === '');

    if (hasEmpty) {
      setError('Please fill all fields');
      return;
    }

    console.log(input);
    const response = await fetchData({
      url: `auth/signup`,
      method: 'POST',
      data: input,
    });

    if (response?.token) {
      const dec = decript(response.token);
      storage.set('user-data', JSON.stringify(dec));
      storage.set('token', response.token);
      // navigation.navigate('Login' as never);
    } else {
      setError(response?.msg);
    }

    console.log(response, 'wertyui');

    // navigation.navigate('Dashboard');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Sing Up</Text>
        <Input
          placeholder="Full Name"
          value={input.fullName}
          onChangeText={text => {
            setInput(prev => ({ ...prev, fullName: text })), setError('');
          }}
        />
        <Input
          placeholder="Email"
          value={input.email}
          onChangeText={text => {
            setInput(prev => ({ ...prev, email: text })), setError('');
          }}
        />
        <Input
          placeholder="Phone"
          value={input.mobile}
          onChangeText={text => {
            setInput(prev => ({ ...prev, mobile: text })), setError('');
          }}
        />
        <Input
          placeholder="Password"
          value={input.password}
          onChangeText={text => {
            setInput(prev => ({ ...prev, password: text })), setError('');
          }}
        />
        {error && (
          <Text
            style={{ fontSize: wp(4), color: '#FF3D00', marginBottom: wp(6) }}
          >
            {error}
          </Text>
        )}
        <Button
          disabled={loading}
          title={!loading ? 'Sign up' : 'Loading...'}
          onPress={!loading ? handleLogin : () => {}}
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

export default SignupScreen;
