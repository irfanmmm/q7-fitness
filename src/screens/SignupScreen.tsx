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
import { useAxios } from '../hooks/useAxios';
import { storage } from '../utils/storage';
import { useNavigation } from '@react-navigation/native';
import { decript } from '../utils/decript';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useToast } from 'react-native-toast-notifications';

const SignupScreen = () => {
  const insets = useSafeAreaInsets();
  const toast = useToast();

  const navigation = useNavigation();
  const { fetchData, loading } = useAxios();
  const [error, setError] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
  });
  const [input, setInput] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
  });

  const validateInputs = input => {
    const errors = {};

    if (!input.fullName.trim()) {
      errors.fullName = 'Full name is required';
    }

    if (!input.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(input.email)) {
      errors.email = 'Invalid email';
    }

    if (!input.mobile.trim()) {
      errors.mobile = 'Phone number is required';
    } else if (!/^\d{10}$/.test(input.mobile)) {
      errors.mobile = 'Invalid phone number';
    }

    if (!input.password.trim()) {
      errors.password = 'Password is required';
    } else if (input.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }

    return errors;
  };

  const handleLogin = async () => {
    // console.log(validateInputs(input))

    const errors = validateInputs(input);

    if (Object.keys(errors).length > 0) {
      console.log(errors); // { email: 'Invalid email', password: '...' }
      setError(errors);
      return;
    }

    try {
      // console.log(input);
      const response = await fetchData({
        url: `auth/signup`,
        method: 'POST',
        data: input,
      });

      if (response?.token) {
        const dec = decript(response.token);
        storage.set('user-data', JSON.stringify(dec));
        storage.set('token', response.token);
        navigation.navigate('Dashboard' as never);
      } else {
        setError(response?.msg);
      }
    } catch (error) {
      toast.show(error.message || 'SOmthing went wrong', {
        type: 'danger',
        duration: 2000,
      });
    }
    // // navigation.navigate('Dashboard');
  };

  return (
    <SafeAreaView
      edges={['bottom']}
      style={[styles.container, { paddingBottom: insets.bottom  }]}
    >
      <KeyboardAwareScrollView
        style={styles.content}
        enableOnAndroid
        keyboardShouldPersistTaps="handled"
        extraScrollHeight={hp(10)}
      >
        <Text style={styles.title}>Sing Up</Text>
        <Input
          placeholder="Full Name"
          value={input.fullName}
          error={error.fullName}
          onChangeText={text => {
            setInput(prev => ({ ...prev, fullName: text })), setError('');
          }}
        />
        <Input
          placeholder="Email"
          value={input.email}
          error={error.email}
          onChangeText={text => {
            setInput(prev => ({ ...prev, email: text })), setError('');
          }}
        />
        <Input
          placeholder="Phone"
          value={input.mobile}
          error={error.mobile}
          onChangeText={text => {
            setInput(prev => ({ ...prev, mobile: text })), setError('');
          }}
        />
        <Input
          placeholder="Password"
          value={input.password}
          error={error.password}
          onChangeText={text => {
            setInput(prev => ({ ...prev, password: text })), setError('');
          }}
        />
      </KeyboardAwareScrollView>
      <View
        style={{
          paddingHorizontal: 20,
          paddingBottom:20,
          gap: 10,
        }}
      >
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
    paddingVertical: hp(20),

    // justifyContent: 'center',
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
    // position: 'absolute',
    // bottom: hp(4),
    // left: wp(100 / 4),
    // alignItems: 'center',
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
