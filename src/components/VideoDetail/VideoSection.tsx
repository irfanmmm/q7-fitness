import { Image, StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import { wp } from '../../utils/sizes';
import { colors } from '../../utils/colors';
import Video from 'react-native-video';

const VideoSection = ({ item ,play}: { item: any;play:boolean }) => {
  const [loading, setLoading] = useState(true);

  // Fires when the video is fully loaded and ready to play
  const handleLoad = () => {
    setLoading(false);
  };

  console.log
  (play)

  return (
    <View style={styles.videoArea}>
      {loading && (
        <Image
          source={{ uri: item?.thumbnailUrl }}
          resizeMode="cover"
          style={{
            width: '100%',
            height: '100%',
            position: 'absolute', // overlay under the video
            zIndex:1000
          }}
        />
      )}
      <Video
        source={{ uri: item?.url }}
        paused={play}
        resizeMode="cover"
        controls
        onLoad={handleLoad} // ✅ use this instead of onBuffer
        style={{
          width: '100%',
          height: '100%',
          borderRadius: wp(2),
        }}
      />
    </View>
  );
};

export default VideoSection;

const styles = StyleSheet.create({
  videoArea: {
    width: '100%',
    height: wp(80),
    backgroundColor: colors.purewhite,
    borderRadius: wp(2),
    overflow: 'hidden',
    marginBottom:wp(6)
  },
});
