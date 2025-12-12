import { Alert, Image, Linking, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import Button from './Button';
import { wp } from '../utils/sizes';
import { colors } from '../utils/colors';
import LinearGradient from 'react-native-linear-gradient';
import { useAxios } from '../hooks/useAxios';
import moment from 'moment';
import Clipboard from '@react-native-clipboard/clipboard';

const MeetingCard = () => {
  const { fetchData } = useAxios();
  const [meeting, setMeeting] = useState<any>(null);
  const fetchMeetingLink = async () => {
    const response = await fetchData({
      url: 'meeting',
    });

    if (response.length > 0) {
      console.log(response, 'meetingmeeting');
      setMeeting(response[0]);
    }
  };

  const hanleClickMeeting = () => {
    if (meeting?.password) {
      Clipboard.setString(meeting.password);
      Alert.alert('Copied', 'Meeting password copied to clipboard');
    }
    Linking.openURL(meeting?.meetingLink);
  };

  useEffect(() => {
    fetchMeetingLink();
  }, []);

  const formattedDateTime =
    meeting?.date && meeting?.time
      ? `${moment(meeting.date, 'YYYY-MM-DD').format(
          'MMM D, YYYY',
        )} at ${moment(meeting.time, 'HH:mm').format('hh:mm A')}`
      : 'No date/time available';
  return (
    <LinearGradient
      colors={[colors.input_bg, colors.input_bg]}
      // locations={[0.5, 0.5]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.conatiner}
    >
      <View style={{ width: '60%' }}>
        <Text style={styles.title}>{meeting?.topic}</Text>
        <Text style={styles.description}>{formattedDateTime}</Text>
        <Button title="Start Training" onPress={hanleClickMeeting} />
      </View>
      <View
        style={{
          width: wp(20),
          height:wp(20),
          justifyContent: 'flex-end',
          alignItems: 'flex-end',
        }}
      >
        <Image
          resizeMode="cover"
          style={{
            width:"100%",
            height:"100%"
          }}
          source={require('../assets/images/video-call.png')}
        />
      </View>
    </LinearGradient>
  );
};

export default MeetingCard;

const styles = StyleSheet.create({
  conatiner: {
    padding: wp(6),
    margin: wp(6),
    borderRadius: wp(2),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: colors.text_white,
    fontSize: wp(6),
    fontWeight: '700',
    marginBottom: wp(2),
  },
  description: {
    color: colors.text_white,
    fontSize: wp(4),
    marginBottom: wp(4),
  },
});
