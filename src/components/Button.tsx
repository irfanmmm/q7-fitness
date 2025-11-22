import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import React from 'react';
import { colors } from '../utils/colors';
import { wp } from '../utils/sizes';

type Props = {
  title: string;
  onPress: () => void;
} & TouchableOpacityProps; 

const Button = ({ title, onPress, ...props }: Props) => {
  return (
    <TouchableOpacity style={[styles.loginButton, props.style]} onPress={onPress} {...props}>
      <Text style={styles.loginButtonText}>{title}</Text>
    </TouchableOpacity>
  );
};

export default Button;

const styles = StyleSheet.create({
  loginButton: {
    backgroundColor: colors.purple_bg,
    paddingVertical: wp(3),
    borderRadius: wp(24),
    justifyContent:"center",
    alignItems:"center",
  },
  loginButtonText: {
    textAlign: 'center',
    color: colors.text_white,
    fontSize: wp(4),
  },
});
