import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Screen } from '../../components/Screen';
import { Text } from '../../components/Text';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { colors, rSpacing, rBorderRadius } from '../../theme';
import { moderateScale } from '../../utils/responsive';
import { useDeviceStore } from '../../store';
import { formatRelative } from '../../utils/formatters';
import { useTranslation } from '../../i18n/useTranslation';

function StatusRow({ label, value, tint }: { label: string; value: string; tint?: string }) {
  return (
    <View style={styles.row}>
      <Text variant="body" color={colors.textSecondary}>{label}</Text>
      <Text variant="bodyBold" color={tint || colors.text}>{value}</Text>
    </View>
  );
}

export default function DeviceHomeScreen() {
  const nav = useNavigation<any>();
  const { t } = useTranslation();
  const { status, connectionState, disconnect } = useDeviceStore();
  const connected = status.connected;

  return (
    <Screen scroll>
      <Text variant="h1" style={styles.title}>{t('device.title')}</Text>

      {!connected ? (
        <Card variant="elevated" style={styles.emptyCard}>
          <View style={styles.bigIconWrap}>
            <Icon name="device" size={moderateScale(48)} color={colors.primary} strokeWidth={1.5} />
          </View>
          <Text variant="h3" center style={styles.emptyTitle}>{t('device.emptyTitle')}</Text>
          <Text variant="body" color={colors.textSecondary} center style={styles.emptyBody}>
            {t('device.emptyBody')}
          </Text>
          <Button title={t('device.pairDevice')} onPress={() => nav.navigate('Pairing')} variant="primary" size="lg" fullWidth />
          <View style={{ height: rSpacing.sm }} />
          <Button title={t('device.howToInsert')} onPress={() => nav.navigate('InsertionGuide')} variant="ghost" size="md" fullWidth />
        </Card>
      ) : (
        <>
          <Card variant="elevated" style={styles.statusCard}>
            <View style={styles.statusHeader}>
              <View style={styles.connectedRow}>
                <View style={[styles.dot, { backgroundColor: colors.success }]} />
                <Text variant="h3">{t('device.sensorName')}</Text>
              </View>
              <View style={[styles.pill, { backgroundColor: colors.success + '22' }]}>
                <Text variant="captionBold" color={colors.success}>
                  {connectionState === 'measuring' ? t('device.measuring') : t('device.connected')}
                </Text>
              </View>
            </View>

            <View style={styles.divider} />
            <StatusRow label={t('device.battery')} value={`${status.batteryPct}%`} tint={status.batteryPct < 20 ? colors.warning : colors.text} />
            <StatusRow label={t('device.inPlace')} value={status.inPlace ? t('device.yes') : t('device.notDetected')} tint={status.inPlace ? colors.success : colors.textMuted} />
            <StatusRow
              label={t('device.calibration')}
              value={status.calibrationValid ? t('device.valid') : t('device.due')}
              tint={status.calibrationValid ? colors.success : colors.warning}
            />
            <StatusRow label={t('device.firmware')} value={status.firmware} />
            <StatusRow label={t('device.lastSync')} value={status.lastSync ? formatRelative(status.lastSync) : '--'} />
          </Card>

          {!status.calibrationValid && (
            <Card variant="outlined" style={styles.reminderCard}>
              <View style={styles.reminderHeader}>
                <Icon name="warning" size={16} color={colors.warning} />
                <Text variant="captionBold" color={colors.warning}>{t('device.calibrationRecommended')}</Text>
              </View>
              <Text variant="caption" color={colors.textSecondary} style={{ marginTop: 4 }}>
                {t('device.calibrationReminderBody')}
              </Text>
            </Card>
          )}

          <Button
            title={t('device.viewLiveReadings')}
            onPress={() => nav.navigate('Live')}
            variant="primary"
            size="lg"
            fullWidth
          />
          <View style={{ height: rSpacing.sm }} />
          <Button title={t('device.calibrateSensor')} onPress={() => nav.navigate('Calibration')} variant="outline" size="md" fullWidth />
          <View style={{ height: rSpacing.sm }} />
          <Button title={t('device.howToInsert')} onPress={() => nav.navigate('InsertionGuide')} variant="ghost" size="md" fullWidth />
          <View style={{ height: rSpacing.sm }} />
          <Button title={t('device.disconnect')} onPress={disconnect} variant="ghost" size="md" fullWidth />
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: rSpacing.lg, marginBottom: rSpacing.md },
  emptyCard: { alignItems: 'center', paddingVertical: rSpacing.xl },
  bigIconWrap: { marginBottom: rSpacing.sm },
  emptyTitle: { marginBottom: rSpacing.xs },
  emptyBody: { marginBottom: rSpacing.lg, paddingHorizontal: rSpacing.sm },
  statusCard: { marginBottom: rSpacing.md },
  statusHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  connectedRow: { flexDirection: 'row', alignItems: 'center', gap: rSpacing.sm },
  dot: { width: moderateScale(10), height: moderateScale(10), borderRadius: moderateScale(5) },
  pill: { paddingHorizontal: rSpacing.sm, paddingVertical: moderateScale(4), borderRadius: rBorderRadius.full },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: rSpacing.md },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: rSpacing.xs },
  reminderCard: { marginBottom: rSpacing.md, backgroundColor: colors.warning + '10', borderColor: colors.warning + '40' },
  reminderHeader: { flexDirection: 'row', alignItems: 'center', gap: rSpacing.xs },
});
