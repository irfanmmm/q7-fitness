import React from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors } from '../utils/colors';
import { wp } from '../utils/sizes';

const SearchBar = ({ onSearch }: { onSearch: (text: string) => void }) => {
  return (
    <View style={styles.container}>
      {/* <Icon name="search-outline" size={20} color="#666" style={styles.icon} />
      <Ima */}
      <Image source={require("../assets/images/akar-icons_search.png")} />
      <TextInput
        style={styles.input}
        placeholder="Search workouts..."
        onChangeText={onSearch}
        placeholderTextColor="#999"

      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.input_bg,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginHorizontal: wp(6),
    marginVertical: 10,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color:colors.text_white,
  },
});

export default SearchBar;