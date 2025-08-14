import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Platform, StyleSheet, TextInput, View } from 'react-native';
import { useThemeColor } from '../hooks/useThemeColor';
import { SearchBarProps } from '../types/profile';

const SearchBar: React.FC<SearchBarProps> = ({ value, onChangeText, placeholder, style }) => {
  const backgroundColor = useThemeColor({ light: '#f0f0f0', dark: '#2c2c2c' }, 'background');
  const textColor = useThemeColor({ light: '#000000', dark: '#ffffff' }, 'text');
  const placeholderColor = useThemeColor({ light: '#666666', dark: '#999999' }, 'text');

  return (
    <View style={[styles.container, { backgroundColor }, style]}>
      <Ionicons name="search" size={20} color={placeholderColor} style={styles.icon} />
      <TextInput
        style={[styles.input, { color: textColor }]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder || 'Search profiles...'}
        placeholderTextColor={placeholderColor}
        returnKeyType="search"
        clearButtonMode="while-editing"
        autoCapitalize="none"
        autoCorrect={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 10,
    marginHorizontal: 16,
    marginVertical: 8,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    padding: 0,
    height: Platform.OS === 'ios' ? 24 : undefined,
  },
});

export default SearchBar;
