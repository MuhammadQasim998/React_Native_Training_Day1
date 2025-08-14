import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Dimensions, Image, Platform, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useThemeColor } from '../hooks/useThemeColor';
import { ProfileCardProps } from '../types/profile';
import ContactButton from './ContactButton';
import { ThemedText } from './ThemedText';
import { ThemedView } from './ThemedView';

const { width } = Dimensions.get('window');
const CARD_PADDING = 16;
const CARD_WIDTH = width - (CARD_PADDING * 2);

const ProfileCard: React.FC<ProfileCardProps> = ({ profile, onPress, onRemove }) => {
  const backgroundColor = useThemeColor({ light: '#ffffff', dark: '#1c1c1c' }, 'background');
  const textColor = useThemeColor({ light: '#000000', dark: '#ffffff' }, 'text');
  const subtitleColor = useThemeColor({ light: '#666666', dark: '#999999' }, 'text');

  const renderSocialMediaLinks = () => {
    return (
      <View style={styles.socialContainer}>
        {profile.socialMedia.map((social, index) => (
          <TouchableOpacity
            key={`${social.platform}-${index}`}
            style={styles.socialButton}
            onPress={() => {}}
          >
            <Ionicons
              name={`logo-${social.platform}`}
              size={24}
              color={textColor}
            />
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <ThemedView style={[styles.card, { backgroundColor }]}>
      <View style={styles.header}>
        <Image
          source={{ uri: profile.avatar }}
          style={styles.avatar}
        />
        <View style={styles.headerText}>
          <View style={styles.nameRow}>
            <ThemedText style={styles.name}>{profile.name}</ThemedText>
            {onRemove && (
              <TouchableOpacity
                onPress={() => onRemove(profile.id)}
                style={styles.removeButton}
              >
                <Ionicons name="close-circle" size={20} color="#FF3B30" />
              </TouchableOpacity>
            )}
          </View>
          <ThemedText style={[styles.title, { color: subtitleColor }]}>
            {profile.title}
          </ThemedText>
        </View>
      </View>

      <ThemedText style={styles.bio}>{profile.bio}</ThemedText>

      <View style={styles.contactContainer}>
        <ContactButton
          type="call"
          value={profile.phone}
          onPress={() => {}}
        />
        <ContactButton
          type="email"
          value={profile.email}
          onPress={() => {}}
        />
        <ContactButton
          type="message"
          value={profile.phone}
          onPress={() => {}}
        />
      </View>

      {renderSocialMediaLinks()}
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    borderRadius: 16,
    padding: CARD_PADDING,
    marginVertical: 8,
    marginHorizontal: CARD_PADDING,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  removeButton: {
    padding: 4,
    marginLeft: 8,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
  },
  headerText: {
    flex: 1,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
  },
  bio: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  contactContainer: {
    marginBottom: 16,
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#ccc',
  },
  socialButton: {
    padding: 8,
  },
});

export default ProfileCard;
