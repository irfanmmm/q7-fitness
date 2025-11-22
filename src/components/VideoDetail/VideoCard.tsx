import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { wp } from '../../utils/sizes';
import { colors } from '../../utils/colors';
import { VideoItem } from '../../screens/DashboardScreen';

const VideoCard = ({
  item,
  onPress,
}: {
  item: VideoItem;
  onPress: (item: VideoItem) => void;
}) => {
  console.log(item?.url);
  return (
    <Pressable style={styles.conatiner} onPress={() => onPress(item)}>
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
    </Pressable>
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
