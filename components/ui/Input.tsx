import React from 'react';
import { View, TextInput, Text, StyleSheet, TextInputProps, useColorScheme } from 'react-native';
import { useUIStore } from '@/lib/store';
import { getThemeColors } from '@/lib/theme';
import { theme } from '@/lib/theme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
}

export function Input({ label, error, helperText, style, ...props }: InputProps) {
  const { theme: themeMode, fontScale } = useUIStore();
  const systemColorScheme = useColorScheme();
  const mode = themeMode === 'dark' ? 'dark' : systemColorScheme === 'dark' ? 'dark' : 'light';
  const colors = getThemeColors(themeMode === 'high-contrast' ? 'high-contrast' : mode);

  return (
    <View style={styles.container}>
      {label && (
        <Text
          accessibilityRole="text"
          style={[
            styles.label,
            {
              color: colors.text,
              fontSize: 14 * fontScale,
              marginBottom: 6,
            },
          ]}
        >
          {label}
        </Text>
      )}
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: colors.card,
            borderColor: error ? colors.danger : colors.border,
            color: colors.text,
            fontSize: 16 * fontScale,
            minHeight: theme.touchTarget.min,
            paddingHorizontal: 14,
          },
          style,
        ]}
        placeholderTextColor={colors.textSecondary}
        accessibilityLabel={label}
        accessibilityHint={helperText}
        accessibilityState={{ invalid: !!error }}
        {...props}
      />
      {error && (
        <Text
          style={[
            styles.helperText,
            {
              color: colors.danger,
              fontSize: 12 * fontScale,
              marginTop: 4,
            },
          ]}
        >
          {error}
        </Text>
      )}
      {helperText && !error && (
        <Text
          style={[
            styles.helperText,
            {
              color: colors.textSecondary,
              fontSize: 12 * fontScale,
              marginTop: 4,
            },
          ]}
        >
          {helperText}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 12,
  },
  helperText: {
    marginTop: 4,
  },
});
