import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { colors, rTypography, rBorderRadius, rSpacing } from '../theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
}

export function Button({
  title, onPress, variant = 'primary', size = 'md',
  disabled, loading, fullWidth,
}: ButtonProps) {
  const s = rSpacing;
  const t = rTypography;
  const br = rBorderRadius;

  const bg = {
    primary: colors.primary,
    secondary: colors.secondary,
    outline: 'transparent',
    ghost: 'transparent',
  }[variant];

  const txtColor = variant === 'outline' ? colors.primary
    : variant === 'ghost' ? colors.primary
    : colors.white;

  const border = variant === 'outline' ? colors.primary : 'transparent';

  const padV = { sm: s.xs, md: s.sm, lg: s.md }[size];
  const padH = { sm: s.md, md: s.lg, lg: s.xl }[size];
  const fs = { sm: t.caption.fontSize, md: t.button.fontSize, lg: t.button.fontSize }[size];

  return (
    <TouchableOpacity
      style={[
        styles.base,
        {
          backgroundColor: bg,
          borderColor: border,
          borderRadius: br.md,
          paddingVertical: padV,
          paddingHorizontal: padH,
        },
        fullWidth && styles.fullWidth,
        (disabled || loading) && styles.disabled,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={txtColor} size="small" />
      ) : (
        <Text style={[styles.text, { color: txtColor, fontSize: fs }]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
  fullWidth: { width: '100%' },
  disabled: { opacity: 0.5 },
  text: { fontWeight: '600' },
});
