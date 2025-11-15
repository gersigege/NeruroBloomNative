import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { useUIStore } from '@/lib/store';
import { getThemeColors } from '@/lib/theme';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  size?: 'sm' | 'md';
}

export function Badge({ children, variant = 'default', size = 'md' }: BadgeProps) {
  const { theme: themeMode, fontScale } = useUIStore();
  const systemColorScheme = useColorScheme();
  const mode = themeMode === 'dark' ? 'dark' : systemColorScheme === 'dark' ? 'dark' : 'light';
  const colors = getThemeColors(themeMode === 'high-contrast' ? 'high-contrast' : mode);

  const backgroundColor =
    variant === 'default'
      ? colors.primarySoft
      : variant === 'primary'
        ? colors.primarySoft
        : variant === 'success'
          ? `${colors.success}20`
          : variant === 'warning'
            ? `${colors.warning}20`
            : `${colors.danger}20`;

  const textColor =
    variant === 'primary'
      ? colors.primary
      : variant === 'success'
        ? colors.success
        : variant === 'warning'
          ? colors.warning
          : variant === 'danger'
            ? colors.danger
            : colors.text;

  return (
    <View
      style={[
        styles.badge,
        styles[size],
        {
          backgroundColor,
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          styles[`text_${size}`],
          {
            color: textColor,
            fontSize: (size === 'sm' ? 12 : 14) * fontScale,
          },
        ]}
      >
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  sm: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  md: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  text: {
    fontWeight: '600',
  },
  text_sm: {
    fontSize: 12,
  },
  text_md: {
    fontSize: 14,
  },
});
