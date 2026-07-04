import React from 'react';
import { Text as RNText, TextStyle } from 'react-native';
import { colors, rTypography } from '../theme';

type TextVariant = 'h1' | 'h2' | 'h3' | 'body' | 'bodyBold' | 'caption' | 'captionBold' | 'small';

interface TextProps {
  children: React.ReactNode;
  variant?: TextVariant;
  color?: string;
  center?: boolean;
  style?: TextStyle | TextStyle[];
}

function extractFontSize(style: TextStyle | TextStyle[] | undefined): number | undefined {
  if (!style) return;
  if (Array.isArray(style)) {
    let last: number | undefined;
    for (const s of style) {
      if (s?.fontSize) last = s.fontSize;
    }
    return last;
  }
  return style.fontSize;
}

export function Text({ children, variant = 'body', color, center, style }: TextProps) {
  const base = rTypography[variant];
  const styleFontSize = extractFontSize(style);
  const fontSize = styleFontSize ?? base.fontSize;
  const lineHeight = base.lineHeight;
  const safeLineHeight = lineHeight < fontSize ? Math.round(fontSize * 1.3) : undefined;

  return (
    <RNText
      style={[
        { color: color || colors.text },
        base,
        center && { textAlign: 'center' },
        style,
        safeLineHeight != null ? { lineHeight: safeLineHeight } : null,
      ]}
    >
      {children}
    </RNText>
  );
}
