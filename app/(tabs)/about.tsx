import ParallaxScrollView from '@/components/parallax-scroll-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#8fb7ff', dark: '#353636' }}
      headerImage={
        <IconSymbol
          size={310}
          color={Colors.light.secondary}
          name="info.circle.fill"
          style={styles.headerImage}
        />
      }
    >
        <View style={styles.titleContainer}>
            <View style={styles.content}>
                <Text style={styles.header}>About App</Text>
                <Text style={styles.description}>
                    This app is a React Native and Expo demo designed to understand different navigation techniques including link creation, dynamic routing, push and replace navigation, and programmatic navigation.
                </Text>
            </View>

            <View>
                <Text style={styles.label}>Version</Text>
                <Text style={styles.description}>1.0.0</Text>
                <Text style={styles.label}>Author</Text>
                <Text style={styles.description}>John Doe</Text>
                <Text style={styles.label}>Contact</Text>
                <Text style={styles.description}>john.doe@example.com</Text>
            </View>
            {/* Programmatic navigation using Pressable */}
            <Pressable 
                style={styles.button} 
                onPress={() => router.push('/')}
            >
                <Text style={styles.buttonText}>Go Home</Text>
            </Pressable>
            {/* Programmatic navigation using Pressable with replace */}
            <Pressable 
                style={[styles.button, styles.buttonReplace]} 
                onPress={() => router.replace('/')}
            >
                <Text style={styles.buttonText}>Go Home</Text>
            </Pressable>
        </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  button: {
    marginTop: 20,
    padding: 16,
    backgroundColor: Colors.light.secondary,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonReplace: {
    marginTop: 12,
    padding: 16,
    backgroundColor: Colors.light.secondary,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    fontWeight: 'bold',
  },
    titleContainer: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  description: {
    fontSize: 16,
    color: Colors.light.text,
    marginTop: 12,  
    textAlign: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.secondary,
    paddingBottom: 16,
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
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.light.tint,
    marginBottom: 4,
    marginTop: 16,
    textTransform: 'uppercase',
  },
});
