import React from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { useQueryClient } from '@tanstack/react-query';
import { Screen } from '../components/Screen';
import { Text } from '../components/Text';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { colors, rSpacing } from '../theme';
import { useAuthStore } from '../store';
import { useTranslation } from '../i18n/useTranslation';

function InfoRow({ label, value, border }: { label: string; value: string; border?: boolean }) {
  return (
    <View style={[styles.row, border && styles.rowBorder]}>
      <Text variant="body">{label}</Text>
      <Text variant="body" color={colors.textSecondary}>{value}</Text>
    </View>
  );
}

export default function SettingsScreen() {
  const qc = useQueryClient();
  const logout = useAuthStore((s) => s.logout);
  const { t } = useTranslation();

  const onLogout = () => {
    Alert.alert(t('settings.logoutAlertTitle'), t('settings.logoutAlertBody'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('settings.logoutAlertTitle'),
        style: 'destructive',
        onPress: async () => {
          qc.clear();
          await logout();
        },
      },
    ]);
  };

  return (
    <Screen scroll hasHeader>
      <Text variant="captionBold" color={colors.textSecondary} style={styles.section}>{t('settings.preferences')}</Text>
      <Card variant="outlined">
        <InfoRow label={t('settings.appearance')} value={t('settings.light')} border />
        <InfoRow label={t('settings.tempUnits')} value="°C" border />
        <InfoRow label={t('settings.darkMode')} value={t('common.comingSoon')} />
      </Card>

      <Text variant="captionBold" color={colors.textSecondary} style={styles.section}>{t('settings.about')}</Text>
      <Card variant="outlined">
        <InfoRow label={t('settings.version')} value="0.0.1 (mock)" border />
        <InfoRow label={t('settings.build')} value="Sprint 7" />
      </Card>

      <View style={{ height: rSpacing.xl }} />
      <Button title={t('settings.logOut')} onPress={onLogout} variant="outline" size="lg" fullWidth />
      <View style={{ height: rSpacing.lg }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { letterSpacing: 0.5, marginTop: rSpacing.lg, marginBottom: rSpacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: rSpacing.md },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
});
