import React from 'react';
import { View, Text, ViewProps, StyleSheet, useColorScheme } from 'react-native';
import { useUIStore } from '@/lib/store';
import { getThemeColors } from '@/lib/theme';

interface CardProps extends ViewProps {
  children: React.ReactNode;
}

export function Card({ children, style, ...props }: CardProps) {
  const { theme: themeMode } = useUIStore();
  const systemColorScheme = useColorScheme();
  const mode = themeMode === 'dark' ? 'dark' : systemColorScheme === 'dark' ? 'dark' : 'light';
  const colors = getThemeColors(themeMode === 'high-contrast' ? 'high-contrast' : mode);

  return (
    <View
      accessibilityRole="summary"
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

interface CardTitleProps {
  children: React.ReactNode;
  style?: ViewProps['style'];
}

export function CardTitle({ children, style }: CardTitleProps) {
  const { theme: themeMode, fontScale } = useUIStore();
  const systemColorScheme = useColorScheme();
  const mode = themeMode === 'dark' ? 'dark' : systemColorScheme === 'dark' ? 'dark' : 'light';
  const colors = getThemeColors(themeMode === 'high-contrast' ? 'high-contrast' : mode);

  return (
    <Text
      accessibilityRole="header"
      style={[
        {
          fontSize: 18 * fontScale,
          fontWeight: '700',
          marginBottom: 8,
          color: colors.text,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

interface CardSubProps {
  children: React.ReactNode;
  style?: ViewProps['style'];
}

export function CardSub({ children, style }: CardSubProps) {
  const { theme: themeMode, fontScale } = useUIStore();
  const systemColorScheme = useColorScheme();
  const mode = themeMode === 'dark' ? 'dark' : systemColorScheme === 'dark' ? 'dark' : 'light';
  const colors = getThemeColors(themeMode === 'high-contrast' ? 'high-contrast' : mode);

  return (
    <Text
      style={[
        {
          opacity: 0.7,
          marginBottom: 8,
          fontSize: 14 * fontScale,
          color: colors.textSecondary,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 2,
  },
});
