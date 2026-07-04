import React from 'react';
import { View, StyleSheet, Switch, Share, Alert, ActivityIndicator } from 'react-native';
import { useQueryClient } from '@tanstack/react-query';
import { Screen } from '../components/Screen';
import { Text } from '../components/Text';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { colors, rSpacing } from '../theme';
import { useConsent, useUpdateConsent } from '../hooks/useConsent';
import { useAuthStore } from '../store';
import { ProfileService, ConsentService, LogService } from '../services';
import { mockStore } from '../services/mock/mockStore';
import { useTranslation } from '../i18n/useTranslation';
import type { ConsentState } from '../types';

const CONSENT_ITEMS: { key: keyof ConsentState; titleKey: string; bodyKey: string }[] = [
  { key: 'dataSharing', titleKey: 'privacy.dataUse.title', bodyKey: 'privacy.dataUse.body' },
  { key: 'reproductiveHealth', titleKey: 'privacy.reproductiveHealth.title', bodyKey: 'privacy.reproductiveHealth.body' },
  { key: 'clinicianShare', titleKey: 'privacy.clinicianSharing.title', bodyKey: 'privacy.clinicianSharing.body' },
  { key: 'analytics', titleKey: 'privacy.analytics.title', bodyKey: 'privacy.analytics.body' },
];

export default function PrivacyScreen() {
  const qc = useQueryClient();
  const userId = useAuthStore((s) => s.userId);
  const logout = useAuthStore((s) => s.logout);
  const { data: consent, isLoading } = useConsent();
  const updateConsent = useUpdateConsent();
  const { t } = useTranslation();

  const onExport = async () => {
    if (!userId) return;
    try {
      const [profile, consentData, logs] = await Promise.all([
        ProfileService.getProfile(userId),
        ConsentService.getConsent(userId),
        LogService.getLogs(userId),
      ]);
      const payload = JSON.stringify({ exportedAt: new Date().toISOString(), profile, consent: consentData, logs }, null, 2);
      await Share.share({ message: payload, title: 'Corivue data export' });
    } catch {
      Alert.alert(t('privacy.exportFailedTitle'), t('privacy.exportFailedBody'));
    }
  };

  const onDelete = () => {
    Alert.alert(
      t('privacy.deleteAlertTitle'),
      t('privacy.deleteAlertBody'),
      [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('privacy.delete'),
          style: 'destructive',
          onPress: async () => {
            if (userId) await mockStore.clearUser(userId);
            qc.clear();
            await logout();
          },
        },
      ],
    );
  };

  return (
    <Screen scroll hasHeader>
      <Text variant="body" color={colors.textSecondary} style={styles.intro}>
        {t('privacy.intro')}
      </Text>

      <Text variant="captionBold" color={colors.textSecondary} style={styles.section}>{t('privacy.consent')}</Text>
      <Card variant="outlined">
        {isLoading || !consent ? (
          <View style={styles.loading}><ActivityIndicator color={colors.primary} /></View>
        ) : (
          CONSENT_ITEMS.map((item, i) => (
            <View key={item.key} style={[styles.row, i < CONSENT_ITEMS.length - 1 && styles.rowBorder]}>
              <View style={styles.rowBody}>
                <Text variant="bodyBold">{t(item.titleKey)}</Text>
                <Text variant="caption" color={colors.textSecondary} style={styles.rowDesc}>{t(item.bodyKey)}</Text>
              </View>
              <Switch
                value={consent[item.key]}
                onValueChange={(v) => updateConsent.mutate({ [item.key]: v })}
                trackColor={{ false: colors.border, true: colors.primaryLight }}
                thumbColor={consent[item.key] ? colors.primary : colors.textMuted}
              />
            </View>
          ))
        )}
      </Card>

      <Text variant="captionBold" color={colors.textSecondary} style={styles.section}>{t('privacy.yourData')}</Text>
      <Button title={t('privacy.exportData')} onPress={onExport} variant="outline" size="md" fullWidth />
      <View style={{ height: rSpacing.sm }} />
      <Button title={t('privacy.deleteData')} onPress={onDelete} variant="ghost" size="md" fullWidth />
      <Text variant="small" color={colors.textMuted} center style={styles.note}>
        {t('privacy.note')}
      </Text>

      <View style={{ height: rSpacing.lg }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  intro: { marginTop: rSpacing.md, marginBottom: rSpacing.md },
  section: { letterSpacing: 0.5, marginTop: rSpacing.md, marginBottom: rSpacing.sm },
  loading: { paddingVertical: rSpacing.lg, alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: rSpacing.md },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  rowBody: { flex: 1, marginRight: rSpacing.md },
  rowDesc: { marginTop: 2 },
  note: { marginTop: rSpacing.sm },
});
