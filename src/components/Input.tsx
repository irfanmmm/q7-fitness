import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import React from 'react';
import { colors } from '../utils/colors';
import {  wp } from '../utils/sizes';

const Input = (props: TextInputProps) => {
  return (
    <View>
      <TextInput
        {...props}
        style={[styles.input, props.style]}  // allow passing custom styles also
        placeholderTextColor={colors.text_white}
       
      />
    </View>
  );
};

export default Input;

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.input_bg,
    borderRadius: wp(24),
    height: wp(14),
    paddingHorizontal: wp(10),
    color: colors.text_white,
    textAlign: 'left',
    fontSize:wp(4),
    marginBottom:wp(4)
    // fontSize:wp(14)
  },
});
