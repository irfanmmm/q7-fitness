import { StyleSheet, TextInput, TextInputProps } from 'react-native';
import React, { useEffect } from 'react';
import { colors } from '../utils/colors';
import { wp } from '../utils/sizes';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

interface Props extends TextInputProps {
  error?: string;
}

const LABEL_TOP_INACTIVE = wp(4.5);
const LABEL_TOP_ACTIVE = wp(1.2);

const LABEL_FONT_INACTIVE = wp(4);
const LABEL_FONT_ACTIVE = wp(3);
const Input = (props: Props) => {
  const focused = useSharedValue(0);
  const errorAnim = useSharedValue(0);

  const handleFocus = () => {
    focused.value = withTiming(1, { duration: 200 });
  };

  const handleBlur = () => {
    console.log("unblerr----",props)
    if (!props.value) {
      focused.value = withTiming(0, { duration: 200 });
    }else{
      focused.value = withTiming(1, { duration: 200 });
    }
  };

  useEffect(() => {
    if (props.error) {
      errorAnim.value = withTiming(1, { duration: 200 });
      focused.value = withTiming(1, { duration: 200 }); // keep label up
    } else {
      errorAnim.value = withTiming(0, { duration: 200 });
    }
  }, [props.error]);

  const labelStyle = useAnimatedStyle(() => {
    return {
      top: interpolate(
        focused.value,
        [0, 1],
        [LABEL_TOP_INACTIVE, LABEL_TOP_ACTIVE],
      ),
      fontSize: interpolate(
        focused.value,
        [0, 1],
        [LABEL_FONT_INACTIVE, LABEL_FONT_ACTIVE],
      ),
      color: props.error
        ? '#FF3D00'
        : focused.value
        ? colors.purple_text
        : '#999',
    };
  });

  const inputContainerStyle = useAnimatedStyle(() => ({
    borderColor: props.error
      ? '#FF3D00'
      : focused.value
      ? colors.purple_text
      : 'rgba(255,255,255,0.3)',
  }));

  const errorStyle = useAnimatedStyle(() => ({
    opacity: errorAnim.value,
    bottom: interpolate(errorAnim.value, [0, 1], [5, -20]),
  }));
  return (
    <Animated.View style={[styles.container, inputContainerStyle]}>
     
        <Animated.Text style={[styles.label, labelStyle]}>
          {props.placeholder}
        </Animated.Text>
     
      <TextInput
        value={props.value}
        onChangeText={props.onChangeText}
        onFocus={handleFocus}
        onBlur={handleBlur}
        style={styles.input}
        placeholder=""
        placeholderTextColor="transparent"
        {...props}
      />
      {props.error && (
        <Animated.Text style={[styles.errorText, errorStyle]}>
          {props.error}
        </Animated.Text>
      )}
    </Animated.View>
  );
};

export default Input;

const styles = StyleSheet.create({
  container: {
    height: wp(14),
    borderRadius: wp(3),
    borderWidth: 1.5,
    backgroundColor: colors.input_bg,
    marginBottom: wp(7),
    justifyContent: 'center',
  },
  label: {
    position: 'absolute',
    left: wp(4),
    backgroundColor: colors.input_bg,
    paddingHorizontal: wp(1),
  },
  input: {
    height: '100%',
    paddingHorizontal: wp(4),
    paddingTop: wp(6),
    color: colors.text_white,
    fontSize: wp(4),
  },
  errorText: {
    color: '#FF3D00',
    fontSize: wp(3.2),
    marginTop: wp(1),
    marginLeft: wp(4),
    position: 'absolute',
  },
});
