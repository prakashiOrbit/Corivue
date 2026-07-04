import React from 'react';
import { View, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, rSpacing } from '../theme';

// Above this content width, stretch-to-edge layouts (long text lines, wide
// forms) start to look broken on tablets. Center a max-width column instead.
const MAX_CONTENT_WIDTH = 600;

interface ScreenProps {
  children: React.ReactNode;
  scroll?: boolean;
  style?: object;
  /**
   * Set true when this screen renders under a visible native stack header
   * (headerShown: true) — that header already reserves the top safe-area
   * inset, so Screen shouldn't pad for it again.
   */
  hasHeader?: boolean;
}

export function Screen({ children, scroll = false, style, hasHeader = false }: ScreenProps) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const isWide = width > MAX_CONTENT_WIDTH;

  const contentStyle = {
    paddingTop: hasHeader ? 0 : insets.top,
    paddingBottom: insets.bottom + rSpacing.lg,
    paddingLeft: insets.left + rSpacing.md,
    paddingRight: insets.right + rSpacing.md,
  };

  const content = isWide ? (
    <View style={styles.wideCenterer}>
      <View style={styles.wideColumn}>{children}</View>
    </View>
  ) : (
    children
  );

  if (scroll) {
    return (
      <ScrollView
        style={[styles.container, style]}
        contentContainerStyle={contentStyle}
        showsVerticalScrollIndicator={false}
      >
        {content}
      </ScrollView>
    );
  }

  return <View style={[styles.container, contentStyle, style]}>{content}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  wideCenterer: {
    flex: 1,
    alignItems: 'center',
  },
  wideColumn: {
    flex: 1,
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
  },
});
