import React, { useMemo } from 'react';
import { FlatList, ListRenderItemInfo, StyleSheet } from 'react-native';
import { Profile, ProfileListProps } from '../types/profile';
import ProfileCard from './ProfileCard';

const ProfileList: React.FC<ProfileListProps> = ({
  profiles,
  onProfilePress,
  onRemoveProfile,
  searchQuery,
}) => {
  const filteredProfiles = useMemo(() => {
    if (!searchQuery) return profiles;
    
    const searchTerm = searchQuery.toLowerCase();
    return profiles.filter(profile => {
      return profile.name.toLowerCase().includes(searchTerm);
    });
  }, [profiles, searchQuery]);

  const renderItem = ({ item }: ListRenderItemInfo<Profile>) => (
    <ProfileCard
      profile={item}
      onPress={() => onProfilePress?.(item)}
      onRemove={onRemoveProfile}
    />
  );

  const keyExtractor = (item: Profile) => item.id;

  return (
    <FlatList
      data={filteredProfiles}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
      initialNumToRender={5}
      maxToRenderPerBatch={5}
      windowSize={5}
      removeClippedSubviews={true}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    paddingBottom: 20,
  },
});

export default ProfileList;
