import React from 'react';
import { View, StyleSheet, Switch } from 'react-native';
import { Screen } from '../components/Screen';
import { Text } from '../components/Text';
import { Card } from '../components/Card';
import { colors, rSpacing } from '../theme';
import { useNotificationPrefsStore } from '../store';
import { useTranslation } from '../i18n/useTranslation';
import type { NotificationKind } from '../types';

const ITEMS: { kind: NotificationKind; titleKey: string; bodyKey: string }[] = [
  { kind: 'fertile', titleKey: 'notifSettings.fertile.title', bodyKey: 'notifSettings.fertile.body' },
  { kind: 'ph-nudge', titleKey: 'notifSettings.phNudge.title', bodyKey: 'notifSettings.phNudge.body' },
  { kind: 'battery', titleKey: 'notifSettings.battery.title', bodyKey: 'notifSettings.battery.body' },
  { kind: 'sync', titleKey: 'notifSettings.sync.title', bodyKey: 'notifSettings.sync.body' },
];

export default function NotificationSettingsScreen() {
  const { prefs, setPref } = useNotificationPrefsStore();
  const { t } = useTranslation();

  return (
    <Screen scroll hasHeader>
      <Text variant="body" color={colors.textSecondary} style={styles.intro}>
        {t('notifSettings.intro')}
      </Text>
      <Card variant="outlined">
        {ITEMS.map((item, i) => (
          <View key={item.kind} style={[styles.row, i < ITEMS.length - 1 && styles.rowBorderBottom]}>
            <View style={styles.rowBody}>
              <Text variant="bodyBold">{t(item.titleKey)}</Text>
              <Text variant="caption" color={colors.textSecondary} style={styles.rowDesc}>{t(item.bodyKey)}</Text>
            </View>
            <Switch
              value={prefs[item.kind]}
              onValueChange={(v) => setPref(item.kind, v)}
              trackColor={{ false: colors.border, true: colors.primaryLight }}
              thumbColor={prefs[item.kind] ? colors.primary : colors.textMuted}
            />
          </View>
        ))}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  intro: { marginTop: rSpacing.md, marginBottom: rSpacing.md },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: rSpacing.md },
  rowBorderBottom: { borderBottomWidth: 1, borderBottomColor: colors.border },
  rowBody: { flex: 1, marginRight: rSpacing.md },
  rowDesc: { marginTop: 2 },
});
