import ParallaxScrollView from '@/components/parallax-scroll-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#8fb7ff', dark: '#353636' }}
      headerImage={
        <IconSymbol
          size={310}
          color={Colors.light.secondary}
          name="house.fill"
          style={styles.headerImage}
        />
      }

    >
        <ScrollView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.header}>Welcome Back!</Text>
                <Text style={styles.description}>
                  Here is your project dashboard. Use the links below to navigate to different sections of the app.
                </Text>
                <Link href="/about" style={styles.link}>
                  <Text style={styles.linkText}>Go to About Page</Text>
                </Link>
                <Link href="/profile/[id]" style={styles.link}>
                  <Text style={styles.linkText}>Go to Profile Page</Text>
                </Link>
                <Link href="/settings" style={styles.link}>
                  <Text style={styles.linkText}>Go to Settings Page</Text>
                </Link>
            </View>
        </ScrollView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  content: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  description: {
    fontSize: 16,
    color: Colors.light.text,
    marginTop: 10,
  },
  header: {    
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.light.text,
  },
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  link: {
    marginTop: 16,
    padding: 16,
    backgroundColor: Colors.light.secondary,
    borderRadius: 5,
    width: '100%',
    alignItems: 'center',

  },
  linkText: {
    color: Colors.light.text,
    fontWeight: 'bold',
    textAlign: 'center',
  }
});
