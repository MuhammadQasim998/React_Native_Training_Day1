import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Platform, StyleSheet, TouchableOpacity } from 'react-native';
import { useThemeColor } from '../hooks/useThemeColor';
import { ContactButtonProps } from '../types/profile';
import { ThemedText } from './ThemedText';

const ContactButton: React.FC<ContactButtonProps> = ({ type, value, onPress }) => {
  const backgroundColor = useThemeColor({ light: '#f0f0f0', dark: '#2c2c2c' }, 'background');
  const textColor = useThemeColor({ light: '#000000', dark: '#ffffff' }, 'text');

  const getIconName = () => {
    switch (type) {
      case 'call':
        return 'call-outline';
      case 'email':
        return 'mail-outline';
      case 'message':
        return 'chatbubble-outline';
      default:
        return 'information-circle-outline';
    }
  };

  const handlePress = async () => {
    try {
      switch (type) {
        case 'call':

          alert(`Calling ${value}`);
          break;
        case 'email':

          alert(`Email to: ${value}`);
          break;
        case 'message':

          alert(`Messages with: ${value}`);
          break;
      }
      onPress?.();
    } catch (error) {
      alert('Unable to perform this action. Please try again later.');
    }
  };

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor }]}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <Ionicons name={getIconName()} size={20} color={textColor} style={styles.icon} />
      <ThemedText style={styles.text}>{type.charAt(0).toUpperCase() + type.slice(1)}</ThemedText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginVertical: 4,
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
  text: {
    fontSize: 16,
    fontWeight: '500',
  },
});

export default ContactButton;
