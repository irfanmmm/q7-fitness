import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { hp, wp } from '../utils/sizes';
import LinearGradient from 'react-native-linear-gradient';
import Button from '../components/Button';
import { colors } from '../utils/colors';
import { useAxios } from '../hooks/useAxios';
import { pick } from '@react-native-documents/picker';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Clipboard from '@react-native-clipboard/clipboard';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { gallery } from '../utils/gallery';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';

const Subscription = () => {
  const navigation = useNavigation();
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);
  const [plans, setPlans] = useState<any>();
  const [selectedPlan, setSelectedPlan] = useState<any>(null);

  const [copied, setCopied] = useState(false);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  const { fetchData, loading } = useAxios();

  const fetchPlans = async () => {
    const response = await fetchData({
      url: 'payments/plans',
    });

    console.log(response, 'responseresponse');

    if (response.plans) {
      setPlans(response);
    }
    console.log(response);
  };

  const handlePayment = async () => {
    try {
      const [documents] = await pick({
        mode: 'import',
        presentationStyle: 'pageSheet',
        allowMultiSelection: false,
      });

      if (!documents) return;

      const file = documents;

      const extAllowed = /\.(png|jpg|jpeg|gif|doc|docx)$/i;
      if (!extAllowed.test(file?.name)) {
        return Alert.alert('Only image or doc files allowed!');
      }
      const uploadedFile = {
        uri: file.uri,
        name: file.name,
        type: file.type || 'application/octet-stream',
      };

      console.log(uploadedFile);

      const formData = new FormData();
      formData.append('planId', selectedPlan?._id);
      formData.append('screenshot', uploadedFile);

      const response = await fetchData({
        url: 'payments/submit-proof',
        method: 'POST',
        data: formData,
        headers: {
          'Content-Type': 'multipart/form-data', // REQUIRED
        },
      });

      if (response?.success) {
        navigation.navigate('RecieptScreen', {
          message: response?.message,
          status: response?.status,
        });
      }

      console.log(documents);
    } catch (error) {
      console.log(error, 'error----');
    }
  };

  const copyToClipboard = async (value: string) => {
    Clipboard.setString(value); // actually copy

    // show the toast
    opacity.value = withTiming(1, { duration: 200 });
    translateY.value = withTiming(10, { duration: 200 });

    await new Promise(resolve => setTimeout(resolve, 1000));

    // Fade OUT after 1.5 sec
    const delay = 1500;
    opacity.value = withDelay(delay, withTiming(0, { duration: 300 }));
    translateY.value = withDelay(delay, withTiming(-10, { duration: 300 })); // move up while fading
  };

  useEffect(() => {
    fetchPlans();
  }, []);
  return (
    <View>
      <Image
        style={{
          width: '100%',
          height: hp(32),
        }}
        resizeMode="stretch"
        source={gallery()}
      />
      <View style={styles.sub_conatiner}>
        <Text style={styles.title}>Millions of Users’ Choice</Text>
        <Text style={styles.subtitle}>
          We believe that our app should inspire you to be the best version of
          yourself
        </Text>
        x
        <View style={{ position: 'relative' }}>
          <View style={styles.uipContainer}>
            <Text style={styles.subtitle}>UPI ID: {plans?.upi?.id}</Text>
            <TouchableOpacity onPress={() => copyToClipboard(plans?.upi?.id)}>
              <Icon name="content-copy" size={22} color={colors.text_white} />
            </TouchableOpacity>
          </View>
          <Animated.View style={[styles.copyTextConatiner, animatedStyle]}>
            <Text style={styles.copyOutPutText}>Copyed</Text>
          </Animated.View>
          <View style={styles.uipContainer}>
            <Text style={styles.subtitle}>Phone No: {plans?.upi?.phone}</Text>
            <TouchableOpacity
              onPress={() => copyToClipboard(plans?.upi?.phone)}
            >
              <Icon name="content-copy" size={22} color={colors.text_white} />
            </TouchableOpacity>
          </View>
        </View>
        <BottomSheetScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.planParantContainer}
          nestedScrollEnabled
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ flexGrow: 1 }}
          gestureEnabled={false}
        >
          {plans?.plans?.map((va: any) => (
            <LinearGradient
              colors={['#786CFF', '#5AC8FA']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[
                styles.planConatiner,
                selectedPlan?._id === va?._id && {
                  borderWidth: 3,
                  borderColor: colors.purple_text,
                },
              ]}
            >
              <Pressable onPress={() => setSelectedPlan(va)}>
                <Text style={styles.planheadding}>{va?.name}</Text>
                <Text style={styles.planamount}>{va?.price} ₹</Text>
              </Pressable>
            </LinearGradient>
          ))}
        </BottomSheetScrollView>
        {selectedPlan && (
          <Button
            touchSoundDisabled
            disabled={loading}
            title={!loading ? 'Upload your reciept' : 'Uploading...'}
            onPress={!loading ? handlePayment : () => {}}
          />
        )}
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
    width: wp(50) - wp(4) - wp(2),
    borderRadius: wp(2),
    padding: wp(3),
    marginTop: wp(4),
    marginRight: wp(4),
    // flex:1,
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
  uipContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    marginTop: wp(4),
    gap: wp(2),
    backgroundColor: colors.input_bg,
    padding: wp(2),
    borderRadius: wp(2),
  },

  planParantContainer: {
    // flexDirection: 'row',
    // alignItems: 'center',
    // justifyContent: 'space-between',
    marginBottom: wp(6),
    maxHeight: wp(30),
    flex: 1,
  },
  copyTextConatiner: {
    alignSelf: 'center',
    backgroundColor: colors.input_bg,
    padding: wp(2),
    borderRadius: wp(2),
    position: 'absolute',
    top: -wp(8), // above the UPI row
  },
  copyOutPutText: {
    color: colors.text_white,
  },
});
