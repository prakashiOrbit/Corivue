import React, { useState } from 'react';
import { StyleSheet, Modal, TouchableOpacity, Pressable } from 'react-native';
import { Text } from './Text';
import { Icon } from './Icon';
import { colors, rSpacing, rBorderRadius } from '../theme';
import { useLocaleStore } from '../store';
import { LANGUAGES } from '../i18n/translations';

/**
 * Globe button that opens a language picker (English / French / Arabic).
 * Selecting a language updates the locale store app-wide.
 */
export function LanguagePicker() {
  const [open, setOpen] = useState(false);
  const lang = useLocaleStore((s) => s.lang);
  const setLanguage = useLocaleStore((s) => s.setLanguage);

  return (
    <>
      <TouchableOpacity
        style={styles.globeBtn}
        onPress={() => setOpen(true)}
        hitSlop={8}
        accessibilityLabel="Change language"
      >
        <Icon name="globe" size={18} color={colors.primary} />
        <Text variant="captionBold" color={colors.primary}>{lang.toUpperCase()}</Text>
      </TouchableOpacity>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
          <Pressable style={styles.sheet}>
            <Text variant="h3" style={styles.sheetTitle}>Language</Text>
            {LANGUAGES.map((l) => {
              const active = l.code === lang;
              return (
                <TouchableOpacity
                  key={l.code}
                  style={[styles.row, active && styles.rowActive]}
                  onPress={() => {
                    setLanguage(l.code);
                    setOpen(false);
                  }}
                  activeOpacity={0.7}
                >
                  <Text variant="body" color={active ? colors.primary : colors.text}>{l.native}</Text>
                  {active && <Icon name="check" size={18} color={colors.primary} strokeWidth={2.5} />}
                </TouchableOpacity>
              );
            })}
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  globeBtn: { flexDirection: 'row', alignItems: 'center', gap: rSpacing.xs },
  overlay: { flex: 1, backgroundColor: colors.overlay, justifyContent: 'center', alignItems: 'center' },
  sheet: {
    backgroundColor: colors.surface,
    borderRadius: rBorderRadius.lg,
    padding: rSpacing.lg,
    width: '78%',
  },
  sheetTitle: { marginBottom: rSpacing.md },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: rSpacing.md,
    paddingHorizontal: rSpacing.sm,
    borderRadius: rBorderRadius.md,
  },
  rowActive: { backgroundColor: colors.background },
});
