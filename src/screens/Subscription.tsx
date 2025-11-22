import {
  Alert,
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { hp, wp } from '../utils/sizes';
import LinearGradient from 'react-native-linear-gradient';
import Button from '../components/Button';
import { colors } from '../utils/colors';
import { useAxios } from '../hooks/useAxios';
import { checkApps, checkPaymentApps, getAllApps } from '../utils/validategp';

const Subscription = () => {
  const [plans, setPlans] = useState<any>();

  const { fetchData } = useAxios();

  const fetchPlans = async () => {
    const response = await fetchData({
      url: 'payments/plans',
    });

    if (response.plans) {
      setPlans(response);
    }
    console.log(response);
  };

  const handlePayment = async item => {
    try {
      const valid = await checkPaymentApps();
      if (!valid) {
        Alert.alert(
          'No UPI app installed',
          'Install GPay / PhonePe / Paytm to continue.',
        );
        return;
      }

      const amount = Number(item?.price || 0).toFixed(2);

      const payeeVpa = 'Q671533963@ybl'; // receiver UPI ID
      const payeeName = 'UNESS BABU P'; // EXACT bank‑registered name

      const params = [
        `pa=${encodeURIComponent(payeeVpa)}`,
        `pn=${encodeURIComponent(payeeName)}`, // name is mandatory here
        `am=${encodeURIComponent(amount)}`,
        'cu=INR',
        `tn=${encodeURIComponent('Payment for Order')}`,
      ];

      const upiUrl = `upi://pay?${params.join('&')}`;

      const supported = await Linking.canOpenURL(upiUrl);
      if (supported) {
        await Linking.openURL(upiUrl);
      } else {
        Alert.alert(
          'No UPI app installed',
          'Install GPay / PhonePe / Paytm to continue.',
        );
      }
    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'Unable to open payment');
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);
  return (
    <View>
      <Image
        style={{
          width: '100%',
          height: hp(30),
        }}
        source={require('../assets/images/defult-bg.png')}
      />
      <View style={styles.sub_conatiner}>
        <Text style={styles.title}>Millions of Users’ Choice</Text>
        <Text style={styles.subtitle}>
          We believe that our app should inspire you to be the best version of
          yourself
        </Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: wp(4),
            gap: wp(2),
          }}
        >
          <Image source={require('../assets/images/Tick Square.png')} />
          <Text style={styles.subtitle}>
            Professional videos with coatches{' '}
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: wp(4),
            gap: wp(2),
          }}
        >
          <Image source={require('../assets/images/Tick Square.png')} />
          <Text style={styles.subtitle}>Over 100 ready-made workouts </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: wp(4),
            gap: wp(2),
          }}
        >
          <Image source={require('../assets/images/Tick Square.png')} />
          <Text style={styles.subtitle}>
            Create your personal training plan{' '}
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: wp(4),
            gap: wp(2),
          }}
        >
          <Image source={require('../assets/images/Tick Square.png')} />
          <Text style={styles.subtitle}>Without advertising </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: wp(6),
          }}
        >
          {plans?.plans?.map(va => (
            <LinearGradient
              colors={['#786CFF', '#5AC8FA']}
              // locations={[0.5, 0.5]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.planConatiner}
            >
              <Pressable onPress={() => handlePayment(va)}>
                <Text style={styles.planheadding}>{va?.name}</Text>
                <Text style={styles.planamount}>{va?.price} ₹</Text>
              </Pressable>
            </LinearGradient>
          ))}
          {/* <LinearGradient
            colors={['#786CFF', '#5AC8FA']}
            // locations={[0.5, 0.5]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.planConatiner}
          >
            <Text style={styles.planheadding}>Monthly</Text>
            <Text style={styles.planamount}>5,99$ </Text>
            <Text style={styles.planduration}>per month</Text>
          </LinearGradient> */}
        </View>
        <Button title="Continue" onPress={() => {}} />
        <Text style={styles.tailtext}>
          Eget nunc scelerisque viverra mauris in aliquam sem fringilla{' '}
        </Text>
      </View>
    </View>
  );
};

export default Subscription;

const styles = StyleSheet.create({
  sub_conatiner: {
    backgroundColor: colors.bg,
    height: hp(80),
    borderTopEndRadius: wp(8),
    borderTopLeftRadius: wp(8),
    position: 'absolute',
    top: hp(28),
    padding: wp(6),
  },
  title: {
    color: colors.text_white,
    fontSize: wp(7),
    fontWeight: 'bold',
    marginBottom: wp(4),
  },
  subtitle: {
    color: colors.text_white,
    fontSize: wp(4),
  },
  planConatiner: {
    backgroundColor: '#786CFF',
    width: '48%',
    borderRadius: wp(2),
    padding: wp(6),
    marginTop: wp(4),
  },
  planheadding: {
    fontSize: wp(5),
    color: colors.text_white,
    textAlign: 'center',
  },
  planamount: {
    fontSize: wp(6),
    color: colors.text_white,
    fontWeight: '700',

    textAlign: 'center',
  },
  planduration: {
    fontSize: wp(3),
    color: colors.text_white,
    textAlign: 'center',
  },
  tailtext: {
    fontSize: wp(3),
    color: colors.text_white,
    textAlign: 'center',
    marginTop: wp(4),
  },
});
