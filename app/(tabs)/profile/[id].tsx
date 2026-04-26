import ParallaxScrollView from '@/components/parallax-scroll-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
    const { id } = useLocalSearchParams();
    
    const [profileData, setProfileData] = useState({
        name: 'Jane Doe',
        username: '@janedoe',
        email: 'jane.doe@email.com',
        phone: '123-456-7890',
        location: 'Seattle, WA',
    });

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#8fb7ff', dark: '#353636' }}
      headerImage={
        <View style={styles.headerImage}>
        <IconSymbol
          size={310}
          color={Colors.light.secondary}
          name="person.fill"
        />
        <View style={styles.headerAvatarContainer}>
              <View style={styles.avatarWrapper}>
                <Image
                  source={{ uri: 'https://randomuser.me/api/portraits/women/8.jpg' }}
                  style={styles.avatar}
                />
              </View>
                <Text style={styles.header}>{profileData.name}</Text>
            </View>
        </View>
      }
    >
        <View style={styles.container}>
          <Text style={styles.tagline}>I love coding!</Text> 
          {/* Display dynamic User ID field */}
          <Text style={styles.label}>USER ID</Text>
          <Text style={styles.description}>{id || 'N/A'}</Text>
          <Text style={styles.label}>NAME</Text>
          <Text style={styles.description}>{profileData.name}</Text>
          <Text style={styles.label}>USERNAME</Text>
          <Text style={styles.description}>{profileData.username}</Text>
          <Text style={styles.label}>EMAIL</Text>
          <Text style={styles.description}>{profileData.email}</Text>
          <Text style={styles.label}>PHONE</Text>
          <Text style={styles.description}>{profileData.phone}</Text>
          <Text style={styles.label}>LOCATION</Text>
          <Text style={styles.description}>{profileData.location}</Text>
        </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: Colors.light.background,
  },
  avatarWrapper: {
    marginTop: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  description: {
    width: '100%',
    color: Colors.light.text,
    textAlign: 'center',
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.secondary,
    paddingBottom: 12,
  },
  header: {    
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.light.text,
    marginTop: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 }, 
    shadowOpacity: 0.4,
    shadowRadius: 2, 
    elevation: 3,
  },
  tagline: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    fontWeight: 'semibold',
    letterSpacing: 1.5,
    color: '#555',
    textAlign: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.secondary,
    paddingBottom: 24,
    marginBottom: 16,
    textTransform: 'uppercase',
  },
  headerAvatarContainer: {
    position: 'absolute',
    alignItems: 'center',
        top: '5%',
        left: '60%',
        right: 0,
        bottom: 0,
  },
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: '-10%',
    position: 'absolute',
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.light.tint,
    marginBottom: 4,

  },
});
