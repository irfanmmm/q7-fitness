// import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
// import React from 'react';
// import { colors } from '../utils/colors';
// import {
//   SafeAreaView,
//   useSafeAreaInsets,
// } from 'react-native-safe-area-context';
// import { hp, wp } from '../utils/sizes';
// import Input from '../components/Input';
// import Button from '../components/Button';
// import { pick } from '@react-native-documents/picker';
// import { KeyboardAvoidingScrollView } from 'react-native-keyboard-avoiding-scroll-view';

// const RecieptScreen = () => {
//   const insets = useSafeAreaInsets();
//   const [receiptUri, setReceiptUri] = React.useState<string>();

//   const handleUplaodRecipet = async () => {
//     const [documents] = await pick({
//       mode: 'import',
//       presentationStyle: 'pageSheet',
//       allowMultiSelection: false,
//     });
//     console.log(documents);
//     if (documents) {
//       console.log(documents);
//       setReceiptUri(documents.uri);
//     }
//   };

//   const handleSave = async () => {};

//   return (
//     <SafeAreaView
//       style={[
//         styles.container,
//         {
//           paddingTop: insets.top + wp(6),
//           paddingBottom: insets.bottom + wp(6),
//         },
//       ]}
//     >
//       {/* Sticky Header */}
//       <View style={styles.headderConatiner}>
//         <Image source={require('../assets/images/Back Button.png')} />
//         <Text style={styles.title}>Upload Your Reciept</Text>
//       </View>

//       <KeyboardAvoidingScrollView
//         stickyFooter={
//           <Button title="Save the transaction" onPress={handleSave} />
//         }
//         contentContainerStyle={{
//           paddingTop: wp(6),
//           paddingBottom: wp(20),
//         }}
//       >
//         <View>
//           <Text>100 RS</Text>

//         </View>
//         <Input placeholder="Full Name" />
//         <Input placeholder="Phone No" />
//         <Input placeholder="Amount" />
//         <Input placeholder="Payment Reference Id" />
//         {receiptUri ? (
//           <Image
//             source={{ uri: receiptUri }}
//             style={{ width: '100%', height: 200, borderRadius: 10 }}
//             resizeMode="cover"
//           />
//         ) : (
//           <Pressable
//             style={styles.addReciptCOntainer}
//             onPress={handleUplaodRecipet}
//           >
//             <Image source={require('../assets/images/AddIcon.png')} />
//             <Text style={styles.uploadTitile}>Add Payment Recipt</Text>
//           </Pressable>
//         )}
//       </KeyboardAvoidingScrollView>
//     </SafeAreaView>
//   );
// };

// export default RecieptScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: colors.bg,
//     paddingHorizontal: wp(4),
//   },
//   headderConatiner: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   title: {
//     fontSize: wp(5),
//     color: colors.text_white,
//     fontWeight: 'bold',
//     flex: 2,
//     textAlign: 'center',
//   },
//   inputContainer: {
//     // flex: 1,
//     // justifyContent: 'center',
//   },
//   addReciptCOntainer: {
//     width: '100%',
//     height: hp(20),
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderColor: colors.purple_bg,
//     borderWidth: 1,
//     borderRadius: wp(8),
//   },
//   uploadTitile: {
//     fontSize: wp(4),
//     color: colors.text_white,
//     marginTop: wp(4),
//     fontWeight: '500',
//   },
// });

import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { wp } from '../utils/sizes';
import { colors } from '../utils/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import { storage } from '../utils/storage';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/AntDesign';

const STATUS = {
  PENDING: 'Pending for approval',
  REJECTED: 'Rejected',
  SUCCESS: 'Payment Successful',
};
const RecieptScreen = () => {
  const { params } = useRoute();
  const navigation = useNavigation();

  const handleLogout = () => {
    storage.clearAll();
  };
  return (
    <SafeAreaView style={[styles.container]} edges={['bottom', 'top']}>
      {params?.status === 'REJECTED' ? (
        <View
          style={{
            backgroundColor: 'red',
            opacity: 0.6,
            borderRadius: wp(50),
            padding: wp(8),
          }}
        >
          <Icon name="close" size={wp(20)} />
        </View>
      ) : (
        <View
          style={{
            width: wp(30),
            height: wp(30),
          }}
        >
          <Image
            style={{
              width: '100%',
              height: '100%',
            }}
            source={require('../assets/images/success icon component.png')}
          />
        </View>
      )}
      <Text style={styles.title}>
        {STATUS?.[params?.status] ?? params?.status}
      </Text>
      <Text style={styles.description}>{params?.message}</Text>
      <Pressable onPress={() => navigation.navigate('ProfileScreen' as never)}>
        <Text
          style={[
            styles.description,
            {
              color: colors.purple_text,
            },
          ]}
        >
          Contact us
        </Text>
      </Pressable>

      <Pressable style={styles.back_homeButton} onPress={handleLogout}>
        <Text style={styles.backButtonTitle}>Back to login</Text>
      </Pressable>
    </SafeAreaView>
  );
};

export default RecieptScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.bg,
    padding: wp(6),
  },
  title: {
    fontSize: wp(6),
    fontWeight: 'bold',
    marginTop: wp(2),
    color: colors.text_white,
    opacity: 0.6,
  },
  description: {
    fontSize: wp(4),
    // fontWeight: 'bold',
    marginTop: wp(2),
    textAlign: 'center',
    color: colors.text_white,
    opacity: 0.6,
  },
  back_homeButton: {
    marginTop: wp(4),
    backgroundColor: colors.input_bg,
    borderRadius: wp(2),
    padding: wp(2),
    paddingHorizontal: wp(4),
  },
  backButtonTitle: {
    fontSize: wp(4),
    color: colors.text_white,
    opacity: 0.6,
  },
});
