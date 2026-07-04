import React from 'react';
import { View, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Screen } from '../components/Screen';
import { Text } from '../components/Text';
import { Card } from '../components/Card';
import { Icon, type IconName } from '../components/Icon';
import { colors, rSpacing } from '../theme';
import { moderateScale } from '../utils/responsive';
import { useNotifications, useMarkAsRead, useMarkAllAsRead } from '../hooks/useNotifications';
import { useTranslation } from '../i18n/useTranslation';
import { formatRelative } from '../utils/formatters';
import type { AppNotification, NotificationKind } from '../types';

const KIND_ICON: Record<NotificationKind, IconName> = {
  fertile: 'flower',
  'ph-nudge': 'flask',
  battery: 'battery',
  sync: 'sync',
};

export default function NotificationsScreen() {
  const nav = useNavigation<any>();
  const { t } = useTranslation();
  const { data: notifications = [], isLoading } = useNotifications();
  const markAsRead = useMarkAsRead();
  const markAllAsRead = useMarkAllAsRead();
  const hasUnread = notifications.some((n) => !n.read);

  const onPress = (n: AppNotification) => {
    if (!n.read) markAsRead.mutate(n.id);
  };

  return (
    <Screen scroll hasHeader>
      <View style={styles.topRow}>
        <TouchableOpacity onPress={() => markAllAsRead.mutate()} disabled={!hasUnread} hitSlop={8}>
          <Text variant="captionBold" color={hasUnread ? colors.primary : colors.textMuted}>
            {t('notif.markAllRead')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => nav.navigate('NotificationSettings')} hitSlop={8}>
          <Text variant="captionBold" color={colors.primary}>{t('nav.settings')}</Text>
        </TouchableOpacity>
      </View>

      {isLoading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : notifications.length === 0 ? (
        <View style={styles.centered}>
          <Icon name="bellOff" size={moderateScale(44)} color={colors.textMuted} strokeWidth={1.5} />
          <Text variant="body" color={colors.textSecondary} center style={styles.emptyText}>{t('notif.emptyState')}</Text>
        </View>
      ) : (
        notifications.map((n) => (
          <Card
            key={n.id}
            variant={n.read ? 'outlined' : 'elevated'}
            style={StyleSheet.flatten([styles.row, !n.read && styles.rowUnread])}
            onPress={() => onPress(n)}
          >
            <View style={styles.icon}>
              <Icon name={KIND_ICON[n.kind]} size={22} color={colors.primary} />
            </View>
            <View style={styles.body}>
              <View style={styles.bodyHeader}>
                <Text variant="bodyBold">{n.title}</Text>
                {!n.read && <View style={styles.unreadDot} />}
              </View>
              <Text variant="caption" color={colors.textSecondary}>{n.body}</Text>
              <Text variant="small" color={colors.textMuted} style={styles.time}>{formatRelative(n.time)}</Text>
            </View>
          </Card>
        ))
      )}
      <View style={{ height: rSpacing.lg }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: rSpacing.md },
  centered: { alignItems: 'center', justifyContent: 'center', paddingTop: rSpacing.xxl },
  emptyText: { marginTop: rSpacing.sm },
  row: { flexDirection: 'row', marginBottom: rSpacing.sm },
  rowUnread: { borderLeftWidth: 3, borderLeftColor: colors.primary },
  icon: { marginRight: rSpacing.md },
  body: { flex: 1 },
  bodyHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  unreadDot: { width: moderateScale(8), height: moderateScale(8), borderRadius: moderateScale(4), backgroundColor: colors.primary },
  time: { marginTop: rSpacing.xs },
});
