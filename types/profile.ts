import { StyleProp, ViewStyle } from 'react-native';

export interface SocialMedia {
  platform: 'twitter' | 'linkedin' | 'github' | 'instagram';
  url: string;
}

export interface Profile {
  id: string;
  avatar: string;
  name: string;
  title: string;
  email: string;
  phone: string;
  bio: string;
  socialMedia: SocialMedia[];
}

export interface ContactButtonProps {
  type: 'call' | 'email' | 'message';
  value: string;
  onPress: () => void;
}

export interface ProfileCardProps {
  profile: Profile;
  onPress?: () => void;
  onRemove?: (id: string) => void;
}

export interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  style?: StyleProp<ViewStyle>;
}

export interface ProfileListProps {
  profiles: Profile[];
  onProfilePress?: (profile: Profile) => void;
  onRemoveProfile?: (profileId: string) => void;
  searchQuery: string;
}
