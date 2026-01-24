import { Image, Pressable, StyleSheet, Text, View,Animated } from 'react-native';
import React, { useRef } from 'react';
import { wp } from '../../utils/sizes';
import { colors } from '../../utils/colors';
import { VideoItem } from '../../screens/DashboardScreen';
// import Animated from 'react-native-reanimated';


const AnimatedPerssable = Animated.createAnimatedComponent(Pressable)
const VideoCard = ({
  item,
  onPress,
}: {
  item: VideoItem;
  onPress: (item: VideoItem) => void;
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = ()=>{
        Animated.spring(scaleAnim, {
          toValue: 0.95,
          useNativeDriver: true,
          speed: 40,
          bounciness: 0,
        }).start();
  }
  const handlePressOut = ()=>{
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          speed: 40,
          bounciness: 0,
        }).start();
  }

  return (
    <AnimatedPerssable style={[styles.conatiner,{ transform: [{ scale: scaleAnim }] }]} onPress={() => onPress(item)} onPressIn={handlePressIn}
      onPressOut={handlePressOut}>
      <View style={styles.imageConatiner}>
        <Image
          resizeMode="cover"
          source={{ uri: item?.thumbnailUrl }}
          style={{ width: '100%', height: '100%', borderRadius: wp(2), }}
        />
      </View>

      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.discription}>
        {item.level} <Text style={styles.duartion}></Text>
      </Text>
    </AnimatedPerssable>
  );
};

export default VideoCard;

const styles = StyleSheet.create({
  conatiner: {
    flex: 1,
    // height: wp(50),
    backgroundColor: 'transparent',
  },
  imageConatiner: {
    backgroundColor: colors.purewhite,
    borderRadius: wp(2),
    height: wp(30),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: wp(2),
  },
  title: {
    color: colors.text_white,
    fontSize: wp(4),
    fontWeight: '600',
  },
  discription: {
    color: colors.purple_text,
    fontSize: wp(3.5),
    marginBottom: wp(6),
  },
  duartion: {
    color: colors.text_white,
  },
});
