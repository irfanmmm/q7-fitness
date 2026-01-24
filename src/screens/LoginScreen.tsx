import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import Input from '../components/Input';
import { colors } from '../utils/colors';
import { hp, wp } from '../utils/sizes';
import Button from '../components/Button';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useAxios } from '../hooks/useAxios';
import { storage } from '../utils/storage';
import { decript } from '../utils/decript';
import { useToast } from 'react-native-toast-notifications';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const LoginScreen = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const toast = useToast();
  const { fetchData, loading } = useAxios();
  // const [error, setError] = useState('');
  const [error, setError] = useState({
    mobile: '',
    password: '',
  });
  const [input, setInput] = useState({
    mobile: '',
    password: '',
  });

  const validateInputs = input => {
    const errors = {};

    if (!input.mobile.trim()) {
      errors.mobile = 'mobile or email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(input.mobile)) {
      errors.mobile = 'Invalid mobile or Phone no';
    }

    if (!input.password.trim()) {
      errors.password = 'Password is required';
    } else if (input.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }

    return errors;
  };

  const handleLogin = async () => {
    const errors = validateInputs(input);
    if (Object.keys(errors).length > 0) {
      setError(errors);
      return;
    }

    try {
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

        navigation.reset({
          index: 0,
          routes: [{ name: 'Dashboard' as never }],
        });
        return;
      } else {
        toast.show(response.msg || 'Somthing went wrong', {
          type: 'danger',
          duration: 2000,
        });
      }
    } catch (error) {
      console.log(error);
      toast.show(error.message || 'Somthing went wrong', {
        type: 'danger',
        duration: 2000,
      });
    }
  };

  return (
    <SafeAreaView
      edges={['bottom']}
      style={[styles.container, { paddingBottom: insets.bottom }]}
    >
      <KeyboardAwareScrollView
        style={styles.content}
        enableOnAndroid
        keyboardShouldPersistTaps="handled"
        extraScrollHeight={hp(10)}
      >
        {/* <View style={{
          justifyContent:"center",
          alignItems:"center",
          borderRadius:50
        }} >
        <Image source={require("../assets/icon/ic_launcher.png")}  style={{
          borderRadius:50,
          width:wp(30),
          height:wp(30)
        }} />
        </View> */}
        <Text style={styles.title}>Log In</Text>

        <Input
          placeholder="Phone / Email"
          error={error.mobile}
          value={input.mobile}
          onChangeText={text => {
            setInput(prev => ({ ...prev, mobile: text })), setError('');
          }}
        />
        <Input
          placeholder="Password"
          error={error.password}
          value={input.password}
          onChangeText={text => {
            setInput(prev => ({ ...prev, password: text })), setError('');
          }}
        />
      </KeyboardAwareScrollView>
      <View
        style={{
          paddingHorizontal: 20,
          gap: 10,
          paddingBottom: 20,
        }}
      >
        <Button
          disabled={loading}
          title={!loading ? 'Login' : 'Loading...'}
          onPress={!loading ? handleLogin : () => {}}
        />

        <TouchableOpacity
          style={styles.signupLink}
          onPress={() => navigation.navigate('Signup' as never)}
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
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    padding: 20,
    paddingVertical: hp(20),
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
    // marginTop: wp(3),
    //   position: 'absolute',
    //   bottom: hp(4),
    //   left: wp(100 / 4),
    //   alignItems: 'center',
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
