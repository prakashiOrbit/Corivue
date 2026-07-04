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
import { useTranslation } from '../../i18n/useTranslation';

export default function CalibrationScreen() {
  const nav = useNavigation<any>();
  const { t } = useTranslation();
  const { calibrating, calibrationPct, status, calibrate } = useDeviceStore();
  const done = !calibrating && calibrationPct === 100;

  return (
    <Screen hasHeader>
      <View style={styles.container}>
        <Text variant="h1" style={styles.title}>{t('calibration.title')}</Text>
        <Text variant="body" color={colors.textSecondary} style={styles.intro}>
          {t('calibration.intro')}
        </Text>

        {!calibrating && !done && (
          <Card variant="outlined" style={styles.card}>
            <Text variant="bodyBold" style={{ marginBottom: rSpacing.sm }}>{t('calibration.beforeStart')}</Text>
            <Text variant="caption" color={colors.textSecondary}>
              • {t('calibration.checklist1')}{'\n'}
              • {t('calibration.checklist2')}{'\n'}
              • {t('calibration.checklist3')}
            </Text>
          </Card>
        )}

        {calibrating && (
          <View style={styles.progressArea}>
            <Text style={styles.pctText}>{calibrationPct}%</Text>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${calibrationPct}%` }]} />
            </View>
            <Text variant="caption" color={colors.textSecondary} center style={{ marginTop: rSpacing.md }}>
              {calibrationPct < 50 ? t('calibration.point1') : t('calibration.point2')}
            </Text>
          </View>
        )}

        {done && (
          <Card variant="elevated" style={styles.doneCard}>
            <View style={styles.doneIconWrap}>
              <Icon name="checkCircle" size={moderateScale(48)} color={colors.success} strokeWidth={1.5} />
            </View>
            <Text variant="h3" center>{t('calibration.complete')}</Text>
            <Text variant="caption" color={colors.textSecondary} center style={{ marginTop: rSpacing.xs }}>
              {t('calibration.completeBody')}
            </Text>
          </Card>
        )}

        <View style={styles.footer}>
          {!calibrating && !done && (
            <Button
              title={t('calibration.start')}
              onPress={calibrate}
              variant="primary"
              size="lg"
              fullWidth
              disabled={!status.connected}
            />
          )}
          {done && (
            <Button title={t('calibration.done')} onPress={() => nav.navigate('DeviceHome')} variant="primary" size="lg" fullWidth />
          )}
          {!status.connected && !calibrating && (
            <Text variant="caption" color={colors.warning} center style={{ marginTop: rSpacing.sm }}>
              {t('calibration.connectPrompt')}
            </Text>
          )}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: rSpacing.lg },
  title: { marginBottom: rSpacing.sm },
  intro: { marginBottom: rSpacing.lg },
  card: { marginBottom: rSpacing.md },
  progressArea: { alignItems: 'center', marginTop: rSpacing.xl },
  pctText: { fontSize: moderateScale(48), fontWeight: '800', color: colors.primary, marginBottom: rSpacing.md },
  track: { width: '100%', height: moderateScale(10), borderRadius: rBorderRadius.full, backgroundColor: colors.border, overflow: 'hidden' },
  fill: { height: moderateScale(10), borderRadius: rBorderRadius.full, backgroundColor: colors.primary },
  doneCard: { alignItems: 'center', paddingVertical: rSpacing.xl, marginTop: rSpacing.md },
  doneIconWrap: { marginBottom: rSpacing.sm },
  footer: { marginTop: 'auto', paddingBottom: rSpacing.lg },
});
