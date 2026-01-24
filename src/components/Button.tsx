import {
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native';
import React, { useRef } from 'react';
import { colors } from '../utils/colors';
import { wp } from '../utils/sizes';
import { Animated } from 'react-native';

type Props = {
  title: string;
  onPress: () => void;
  textStyle?:StyleProp<TextStyle>
} & TouchableOpacityProps;

const TuchableAnimation = Animated.createAnimatedComponent(TouchableOpacity);
const Button = ({ title, onPress, ...props }: Props) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
      speed: 40,
      bounciness: 0,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 40,
      bounciness: 0,
    }).start();
  };
  return (
    <TuchableAnimation
      activeOpacity={0.8}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.loginButton,
        { transform: [{ scale: scaleAnim }] },
        props.style,
      ]}
      {...props}
    >
      <Text style={[styles.loginButtonText, props.textStyle]}>{title}</Text>
    </TuchableAnimation>
  );
};

export default Button;

const styles = StyleSheet.create({
  loginButton: {
    backgroundColor: colors.purple_bg,
    paddingVertical: wp(3),
    borderRadius: wp(24),
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginButtonText: {
    textAlign: 'center',
    color: colors.text_white,
    fontSize: wp(4),
  },
});
