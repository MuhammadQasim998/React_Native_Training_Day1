import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import ProfileList from '../../components/ProfileList';
import SearchBar from '../../components/SearchBar';
import { ThemedView } from '../../components/ThemedView';
import { Profile } from '../../types/profile';


const sampleProfiles: Profile[] = [
  {
    id: '1',
    avatar: 'https://i.pravatar.cc/300?img=1',
    name: 'John Doe',
    title: 'Senior Software Engineer',
    email: 'john.doe@techcompany.com',
    phone: '(555) 123-4567',
    bio: 'Passionate about building scalable applications and solving complex problems. Over 8 years of experience in React Native, TypeScript, and cloud architecture.',
    socialMedia: [
      { platform: 'twitter', url: 'https://twitter.com/johndoe' },
      { platform: 'linkedin', url: 'https://linkedin.com/in/johndoe' },
      { platform: 'github', url: 'https://github.com/johndoe' },
    ],
  },
  {
    id: '2',
    avatar: 'https://i.pravatar.cc/300?img=2',
    name: 'Jane Smith',
    title: 'Senior UX Designer',
    email: 'jane.smith@designstudio.com',
    phone: '(555) 987-6543',
    bio: 'Award-winning designer with a passion for creating intuitive and beautiful mobile experiences. Specialized in user research and interaction design.',
    socialMedia: [
      { platform: 'twitter', url: 'https://twitter.com/janesmith' },
      { platform: 'linkedin', url: 'https://linkedin.com/in/janesmith' },
      { platform: 'instagram', url: 'https://instagram.com/janesmith' },
    ],
  },
  {
    id: '3',
    avatar: 'https://i.pravatar.cc/300?img=3',
    name: 'Alex Johnson',
    title: 'Product Manager',
    email: 'alex.johnson@product.com',
    phone: '(555) 456-7890',
    bio: 'Strategic product leader with a track record of launching successful mobile applications. Focus on user-centric development and data-driven decision making.',
    socialMedia: [
      { platform: 'twitter', url: 'https://twitter.com/alexj' },
      { platform: 'linkedin', url: 'https://linkedin.com/in/alexjohnson' },
      { platform: 'github', url: 'https://github.com/alexj' },
    ],
  },
];

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [profiles, setProfiles] = useState<Profile[]>(sampleProfiles);

  const handleAddProfile = () => {
    const newProfile: Profile = {
      id: Date.now().toString(),
      name: 'New Profile',
      title: 'Role Title',
      email: 'email@example.com',
      phone: '(555) 000-0000',
      bio: 'Add your bio here',
      avatar: `https://i.pravatar.cc/300?img=${Math.floor(Math.random() * 70)}`,
      socialMedia: [
        { platform: 'twitter', url: 'https://twitter.com' },
        { platform: 'linkedin', url: 'https://linkedin.com' },
        { platform: 'github', url: 'https://github.com' },
      ],
    };
    setProfiles(prev => [newProfile, ...prev]);
  };

  const handleRemoveProfile = (profileId: string) => {
    setProfiles(prev => prev.filter(p => p.id !== profileId));
  };

  const handleProfilePress = (profile: Profile) => {

    console.log('Selected profile:', profile.name);
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.headerRow}>
          <View style={styles.searchBar}>
            <SearchBar
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search profiles..."
            />
          </View>
          <TouchableOpacity
            style={styles.addButton}
            onPress={handleAddProfile}
          >
            <Ionicons name="add-circle" size={32} color="#007AFF" />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.listContainer}>
        <ProfileList
          profiles={profiles}
          searchQuery={searchQuery}
          onProfilePress={handleProfilePress}
          onRemoveProfile={handleRemoveProfile}
        />
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchContainer: {
    paddingTop: 60,
    paddingHorizontal: 8,
    backgroundColor: '#fff',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchBar: {
    flex: 1,
  },
  addButton: {
    padding: 8,
  },
  listContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
});