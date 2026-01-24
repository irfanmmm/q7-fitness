import React, { useEffect, useRef } from 'react';
import { Pressable, Animated, StyleSheet } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import { colors } from '../../utils/colors';
import { TAB_BUTTON_WIDTH } from './TabConfig';

export default function VideoTabButton({ onPress, isSelected }) {
  const focused = isSelected

  const scale = useRef(new Animated.Value(1)).current;
  const translateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: focused ? 1.4 : 1,
        friction: 6,
        useNativeDriver: true,
      }),
      // Animated.spring(translateY, {
      //   toValue: focused ? -6 : 0,
      //   friction: 6,
      //   useNativeDriver: true,
      // }),
    ]).start();
  }, [focused]);

  return (
    <Pressable onPress={onPress} style={styles.container}>
      <Animated.View
        style={[
          styles.iconWrapper,
          { transform: [{ scale }, { translateY }] },
        ]}
      >
        <Entypo
          name="video"
          size={26}
          color={focused ? colors.purple_text : colors.text_white}
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex: 1,                    // VERY IMPORTANT
    justifyContent: 'center',
    alignItems: 'center',
    width: TAB_BUTTON_WIDTH,
    height: 50,
  },
  iconWrapper: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
