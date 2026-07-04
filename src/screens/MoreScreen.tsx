import React from 'react';
import { View, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useQueryClient } from '@tanstack/react-query';
import { Screen } from '../components/Screen';
import { Text } from '../components/Text';
import { Card } from '../components/Card';
import { Icon, type IconName } from '../components/Icon';
import { colors, rSpacing } from '../theme';
import { useAuthStore } from '../store';
import { useTranslation } from '../i18n/useTranslation';

interface Row {
  icon: IconName;
  labelKey: string;
  target?: string;
  soon?: boolean;
  danger?: boolean;
  onPress?: () => void;
}

export default function MoreScreen() {
  const nav = useNavigation<any>();
  const qc = useQueryClient();
  const logout = useAuthStore((s) => s.logout);
  const { t } = useTranslation();

  const handleLogout = () => {
    Alert.alert(t('settings.logoutAlertTitle'), t('settings.logoutAlertBody'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('settings.logOut'),
        style: 'destructive',
        onPress: async () => {
          qc.clear();
          await logout();
        },
      },
    ]);
  };

  const ROWS: Row[] = [
    { icon: 'bell', labelKey: 'nav.notifications', target: 'Notifications' },
    { icon: 'user', labelKey: 'nav.editProfile', target: 'ProfileEdit' },
    { icon: 'stethoscope', labelKey: 'nav.clinicianShare', target: 'ClinicianShare' },
    { icon: 'lock', labelKey: 'nav.privacy', target: 'Privacy' },
    { icon: 'bellOff', labelKey: 'nav.notificationSettings', target: 'NotificationSettings' },
    { icon: 'settings', labelKey: 'nav.settings', target: 'Settings' },
    { icon: 'logOut', labelKey: 'more.logOut', danger: true, onPress: handleLogout },
  ];

  return (
    <Screen scroll>
      <Text variant="h1" style={styles.title}>{t('tabs.more')}</Text>
      <Card variant="outlined">
        {ROWS.map((row, i) => {
          const isLast = i === ROWS.length - 1;
          return (
            <TouchableOpacity
              key={row.labelKey}
              style={[styles.row, !isLast && styles.rowBorder]}
              activeOpacity={row.soon ? 1 : 0.7}
              disabled={row.soon}
              onPress={() => row.onPress ? row.onPress() : row.target && nav.navigate(row.target)}
            >
              <View style={styles.icon}>
                <Icon name={row.icon} size={20} color={row.danger ? colors.error : colors.textSecondary} />
              </View>
              <Text
                variant="body"
                color={row.danger ? colors.error : row.soon ? colors.textMuted : colors.text}
                style={styles.label}
              >
                {t(row.labelKey)}
              </Text>
              {row.soon ? (
                <Text variant="small" color={colors.textMuted}>{t('more.soon')}</Text>
              ) : (
                <Icon name="chevronRight" size={18} color={colors.textMuted} />
              )}
            </TouchableOpacity>
          );
        })}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: rSpacing.lg, marginBottom: rSpacing.md },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: rSpacing.md },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  icon: { marginRight: rSpacing.md },
  label: { flex: 1 },
});
