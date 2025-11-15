import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  ActivityIndicator,
  PressableProps,
  useColorScheme,
} from 'react-native';
import { useUIStore } from '@/lib/store';
import { getThemeColors } from '@/lib/theme';
import { theme } from '@/lib/theme';

interface ButtonProps extends Omit<PressableProps, 'children'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled,
  style,
  ...props
}: ButtonProps) {
  const { theme: themeMode, fontScale } = useUIStore();
  const systemColorScheme = useColorScheme();
  const mode = themeMode === 'dark' ? 'dark' : systemColorScheme === 'dark' ? 'dark' : 'light';
  const colors = getThemeColors(themeMode === 'high-contrast' ? 'high-contrast' : mode);

  const buttonStyle = [
    styles.button,
    styles[size],
    variant === 'primary' && { backgroundColor: colors.primary },
    variant === 'secondary' && { backgroundColor: colors.primarySoft },
    variant === 'outline' && {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: colors.primary,
    },
    variant === 'ghost' && { backgroundColor: 'transparent' },
    (disabled || isLoading) && { opacity: 0.5 },
    { minHeight: theme.touchTarget.min },
  ];

  const textStyle = [
    styles.text,
    styles[`text_${size}`],
    {
      fontSize: (size === 'sm' ? 14 : size === 'lg' ? 18 : 16) * fontScale,
      color:
        variant === 'primary'
          ? '#FFFFFF'
          : variant === 'outline' || variant === 'ghost'
            ? colors.primary
            : colors.text,
    },
  ];

  return (
    <Pressable
      style={[buttonStyle, style]}
      disabled={disabled || isLoading}
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || isLoading }}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? '#FFFFFF' : colors.primary}
        />
      ) : (
        <Text style={textStyle}>{children}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  sm: {
    paddingVertical: 8,
    minHeight: 36,
  },
  md: {
    paddingVertical: 12,
    minHeight: 44,
  },
  lg: {
    paddingVertical: 16,
    minHeight: 52,
  },
  text: {
    fontWeight: '600',
  },
  text_sm: {
    fontSize: 14,
  },
  text_md: {
    fontSize: 16,
  },
  text_lg: {
    fontSize: 18,
  },
});
