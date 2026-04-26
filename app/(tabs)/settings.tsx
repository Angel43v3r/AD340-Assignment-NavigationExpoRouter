import ParallaxScrollView from '@/components/parallax-scroll-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

export default function SettingsScreen() {
    const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(false);
    const [isDarkModeEnabled, setIsDarkModeEnabled] = useState(false);  
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#8fb7ff', dark: '#353636' }}
      headerImage={
        <IconSymbol
          size={310}
          color={Colors.light.secondary}
          name="gearshape.fill"
          style={styles.headerImage}
        />
      }
    >
        <ScrollView style={styles.titleContainer}>
            <View style={styles.content}>
                <Text style={styles.header}>Settings</Text>
                <View style={styles.settingsRow}>
                    <View>
                        <Text style={styles.label}>Notifications</Text>
                        <Text style={styles.description}>Turn on notifications.</Text>
                    </View>
                    <Switch 
                        value={isNotificationsEnabled} 
                        onValueChange={setIsNotificationsEnabled}
                        trackColor={{ false: '#767577', true: Colors.light.tint }}
                    />
                </View>
                <View style={styles.settingsRow}>
                    <View>
                        <Text style={styles.label}>Dark Mode</Text>
                        <Text style={styles.description}>Set your page to dark mode.</Text>
                    </View>
                    <Switch 
                        value={isDarkModeEnabled} 
                        onValueChange={setIsDarkModeEnabled}
                        trackColor={{ false: '#767577', true: Colors.light.tint }}
                    />
                </View>
                <View style={styles.settingsRow}>
                    <View>
                        <Text style={styles.label}>Language</Text>
                        <Text style={styles.description}>Select your preferred language.</Text>
                    </View>
                    <Pressable style={styles.button}>
                        <Text style={styles.buttonText}>Change</Text>
                    </Pressable>
                </View>
                <View style={styles.settingsRow}>
                    <View>
                        <Text style={styles.label}>Account</Text>
                        <Text style={styles.description}>Edit your account settings.</Text>
                    </View>
                    <Pressable style={styles.button}>
                        <Text style={styles.buttonText}>Edit Profile</Text>
                    </Pressable>
                </View>
            </View>
        </ScrollView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  button: {
    padding: 8,
    backgroundColor: Colors.light.secondary,
    borderRadius: 5,
    alignItems: 'center',
    },
    buttonText: {
    color: Colors.light.text,
    fontWeight: 'bold',
    },       
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  description: {
    fontSize: 12,
    color: Colors.light.text,
    marginTop: 2,
    marginBottom: 16,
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
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.light.tint,
},
  settingsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.secondary,
    },
});
