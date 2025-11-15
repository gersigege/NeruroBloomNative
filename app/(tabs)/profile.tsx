import React from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  useColorScheme,
  Switch,
  Pressable,
  Alert,
} from 'react-native';
import { Card, CardTitle, CardSub } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useUserStore, useUIStore } from '@/lib/store';
import { getThemeColors } from '@/lib/theme';
import { ThemeMode } from '@/lib/theme';

export default function ProfileScreen() {
  const { user, updateUser } = useUserStore();
  const { theme: themeMode, fontScale, highContrast, setTheme, setFontScale, setHighContrast } =
    useUIStore();
  const systemColorScheme = useColorScheme();
  const mode = themeMode === 'dark' ? 'dark' : systemColorScheme === 'dark' ? 'dark' : 'light';
  const colors = getThemeColors(
    highContrast ? 'high-contrast' : themeMode === 'high-contrast' ? mode : themeMode
  );

  const [name, setName] = React.useState(user.name);
  const [email, setEmail] = React.useState(user.email);
  const [emergencyName, setEmergencyName] = React.useState(user.emergencyContact.name);
  const [emergencyPhone, setEmergencyPhone] = React.useState(user.emergencyContact.phone);
  const [shareWithDoctor, setShareWithDoctor] = React.useState(false);

  const handleSave = () => {
    updateUser({
      name,
      email,
      emergencyContact: {
        name: emergencyName,
        phone: emergencyPhone,
      },
    });
    Alert.alert('Success', 'Profile updated successfully!');
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.bg }]}
      contentContainerStyle={styles.content}
    >
      <Card>
        <CardTitle>Personal Information</CardTitle>
        <Input
          label="Name"
          value={name}
          onChangeText={setName}
          placeholder="Enter your name"
          style={styles.input}
        />
        <Input
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
        />
      </Card>

      <Card>
        <CardTitle>Emergency Contact</CardTitle>
        <Input
          label="Contact Name"
          value={emergencyName}
          onChangeText={setEmergencyName}
          placeholder="Enter contact name"
          style={styles.input}
        />
        <Input
          label="Phone Number"
          value={emergencyPhone}
          onChangeText={setEmergencyPhone}
          placeholder="Enter phone number"
          keyboardType="phone-pad"
          style={styles.input}
        />
        <Button onPress={handleSave} style={styles.saveButton}>
          Save Changes
        </Button>
      </Card>

      <Card>
        <CardTitle>Accessibility</CardTitle>
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text
              style={[
                styles.settingLabel,
                {
                  color: colors.text,
                  fontSize: 16 * fontScale,
                  fontWeight: '600',
                },
              ]}
            >
              Font Scale
            </Text>
            <Text
              style={[
                styles.settingDescription,
                {
                  color: colors.textSecondary,
                  fontSize: 14 * fontScale,
                },
              ]}
            >
              {fontScale.toFixed(1)}x
            </Text>
          </View>
          <View style={styles.fontScaleControls}>
            <Pressable
              onPress={() => setFontScale(Math.max(0.8, fontScale - 0.1))}
              style={[
                styles.fontScaleButton,
                {
                  backgroundColor: colors.primarySoft,
                },
              ]}
              accessibilityLabel="Decrease font size"
            >
              <Text
                style={[
                  styles.fontScaleButtonText,
                  {
                    color: colors.primary,
                    fontSize: 18 * fontScale,
                  },
                ]}
              >
                -
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setFontScale(Math.min(1.5, fontScale + 0.1))}
              style={[
                styles.fontScaleButton,
                {
                  backgroundColor: colors.primarySoft,
                },
              ]}
              accessibilityLabel="Increase font size"
            >
              <Text
                style={[
                  styles.fontScaleButtonText,
                  {
                    color: colors.primary,
                    fontSize: 18 * fontScale,
                  },
                ]}
              >
                +
              </Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text
              style={[
                styles.settingLabel,
                {
                  color: colors.text,
                  fontSize: 16 * fontScale,
                  fontWeight: '600',
                },
              ]}
            >
              High Contrast
            </Text>
            <Text
              style={[
                styles.settingDescription,
                {
                  color: colors.textSecondary,
                  fontSize: 14 * fontScale,
                },
              ]}
            >
              Increased contrast for better visibility
            </Text>
          </View>
          <Switch
            value={highContrast}
            onValueChange={setHighContrast}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor="#FFFFFF"
            accessibilityLabel="Toggle high contrast mode"
            accessibilityHint="Increases color contrast for better visibility"
          />
        </View>

        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text
              style={[
                styles.settingLabel,
                {
                  color: colors.text,
                  fontSize: 16 * fontScale,
                  fontWeight: '600',
                },
              ]}
            >
              Theme
            </Text>
            <Text
              style={[
                styles.settingDescription,
                {
                  color: colors.textSecondary,
                  fontSize: 14 * fontScale,
                },
              ]}
            >
              {themeMode === 'light' ? 'Light' : themeMode === 'dark' ? 'Dark' : 'High Contrast'}
            </Text>
          </View>
          <View style={styles.themeButtons}>
            {(['light', 'dark', 'high-contrast'] as ThemeMode[]).map((mode) => (
              <Pressable
                key={mode}
                onPress={() => setTheme(mode)}
                style={[
                  styles.themeButton,
                  themeMode === mode && {
                    backgroundColor: colors.primary,
                  },
                  {
                    borderColor: colors.border,
                  },
                ]}
                accessibilityRole="button"
                accessibilityLabel={`Set theme to ${mode}`}
                accessibilityState={{ selected: themeMode === mode }}
              >
                <Text
                  style={[
                    styles.themeButtonText,
                    {
                      color: themeMode === mode ? '#FFFFFF' : colors.text,
                      fontSize: 12 * fontScale,
                    },
                  ]}
                >
                  {mode === 'high-contrast' ? 'HC' : mode.charAt(0).toUpperCase() + mode.slice(1)}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </Card>

      <Card>
        <CardTitle>Privacy</CardTitle>
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text
              style={[
                styles.settingLabel,
                {
                  color: colors.text,
                  fontSize: 16 * fontScale,
                  fontWeight: '600',
                },
              ]}
            >
              Share with Doctor
            </Text>
            <Text
              style={[
                styles.settingDescription,
                {
                  color: colors.textSecondary,
                  fontSize: 14 * fontScale,
                },
              ]}
            >
              Allow your doctor to access your health data
            </Text>
          </View>
          <Switch
            value={shareWithDoctor}
            onValueChange={setShareWithDoctor}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor="#FFFFFF"
            accessibilityLabel="Toggle sharing data with doctor"
            accessibilityHint="Allows or prevents your doctor from accessing your health tracking data"
          />
        </View>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 16,
  },
  input: {
    marginBottom: 12,
  },
  saveButton: {
    marginTop: 8,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.06)',
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 14,
  },
  fontScaleControls: {
    flexDirection: 'row',
    gap: 8,
  },
  fontScaleButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fontScaleButtonText: {
    fontSize: 18,
    fontWeight: '700',
  },
  themeButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  themeButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  themeButtonText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
