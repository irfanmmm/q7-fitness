import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import React, { useCallback, useState } from 'react';
import { colors } from '../utils/colors';
import { wp } from '../utils/sizes';
import VideoSection from '../components/VideoDetail/VideoSection';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import RenderHTML from 'react-native-render-html';
import Button from '../components/Button';
import { useFocusEffect } from '@react-navigation/native';

interface Props {
  onClose: () => void;
  item: any;
  play: boolean;
}

const VideoSheet = (props: Props) => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [play, setPlay] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setPlay(false);
      return () => {
        setPlay(true);
      };
    }, []),
  );

  console.log(play, 'play');

  return (
    <View
      style={[
        styles.conatiner,
        {
          paddingTop: insets.top + 20,
          paddingBottom: insets.bottom,
        },
      ]}
    >
      <VideoSection item={props.item} play={play} />
      <ScrollView
        nestedScrollEnabled
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingBottom: insets.bottom + wp(40),
        }}
        style={styles.subContainer}
      >
        <Text style={styles.title}>{props?.item?.title}</Text>
        <Text style={styles.description}>{props?.item?.description}</Text>
        <Text style={styles.subHeadding}>Equipment</Text>
        <View style={{ flexDirection: 'row', gap: wp(2) }}>
          {props?.item?.equipments?.map((val, index) => (
            <View key={index} style={styles.equpmentImage}>
              <Image
                resizeMode="cover"
                style={{ width: '100%', height: wp(18) }}
                source={{ uri: val }}
              />
            </View>
          ))}
        </View>

        <Text style={styles.subHeadding}>Exercise technique</Text>
        {/* <Text style={styles.description}>{props.item?.content}</Text> */}
        <RenderHTML
          contentWidth={width - wp(12)}
          source={{ html: props.item?.content || '' }}
          tagsStyles={{
            body: {
              color: colors.text_white,
              fontSize: wp(3.5),
              lineHeight: wp(5),
            },
            p: {
              marginBottom: wp(3),
              color: colors.text_white,
            },
            strong: {
              fontWeight: '700',
            },
            ul: {
              marginBottom: wp(3),
            },
            li: {
              marginBottom: wp(1),
            },
          }}
        />
      </ScrollView>
      {/* <Button
        title="Close"
        onPress={props.onClose}
        style={[styles.closeButton, { bottom: insets.bottom + wp(6) }]}
      /> */}
    </View>
  );
};

export default VideoSheet;

const styles = StyleSheet.create({
  conatiner: {
    backgroundColor: colors.bg,
    padding: wp(6),
    flex: 1,
  },
  subContainer: {
    flex: 1,
  },
  subConatiner: {
    paddingVertical: wp(6),
  },
  title: {
    fontSize: wp(6),
    fontWeight: '700',
    color: colors.text_white,
    marginBottom: wp(3),
  },
  description: {
    fontSize: wp(3.5),
    color: colors.text_white,
    lineHeight: wp(5),
    marginBottom: wp(3),
  },
  subHeadding: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text_white,
    marginTop: wp(4),
    marginBottom: wp(3),
  },
  equpmentImage: {
    backgroundColor: colors.input_bg,
    padding: wp(3),
    borderRadius: wp(2),
    marginVertical: 6,
    width: wp(25),
  },
  equament: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text_white,
    marginBottom: 12,
  },
  closeButton: {
    position: 'absolute',
    paddingHorizontal: 0,
    margin: 0,
    borderColor: colors.purple_text,
    borderWidth: 1,
    borderRadius: wp(20),
    paddingVertical: wp(2),
    backgroundColor: colors.bg,
    width: '100%',
    left: wp(6),
    elevation: 6,
  },
});
