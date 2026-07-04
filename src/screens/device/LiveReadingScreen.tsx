import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Screen } from '../../components/Screen';
import { Text } from '../../components/Text';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { colors, rSpacing, rBorderRadius } from '../../theme';
import { moderateScale } from '../../utils/responsive';
import { useDeviceStore } from '../../store';
import { formatTemp, formatPh } from '../../utils/formatters';
import { useTranslation } from '../../i18n/useTranslation';
import type { LiveSample } from '../../types';

function sampleState(sample: LiveSample | null): { labelKey: string; color: string } {
  if (!sample) return { labelKey: 'live.stateWaiting', color: colors.textMuted };
  if (sample.artifact) return { labelKey: 'live.stateMotion', color: colors.warning };
  if (!sample.stable) return { labelKey: 'live.stateSettling', color: colors.textSecondary };
  return { labelKey: 'live.stateStable', color: colors.success };
}

function ReadoutCard({ label, value, tint, sample }: { label: string; value: string; tint: string; sample: LiveSample | null }) {
  const { t } = useTranslation();
  const state = sampleState(sample);
  return (
    <Card variant="elevated" style={styles.readoutCard}>
      <Text variant="caption" color={colors.textMuted}>{label}</Text>
      <Text style={[styles.readoutValue, { color: tint }]}>{value}</Text>
      <View style={[styles.stateChip, { backgroundColor: state.color + '22' }]}>
        <Text variant="captionBold" color={state.color}>{t(state.labelKey)}</Text>
      </View>
    </Card>
  );
}

export default function LiveReadingScreen() {
  const { t } = useTranslation();
  const { connectionState, liveSample, status, startMeasuring, stopMeasuring } = useDeviceStore();
  const measuring = connectionState === 'measuring';

  useEffect(() => {
    if (status.connected && connectionState !== 'measuring') {
      startMeasuring();
    }
    return () => {
      stopMeasuring();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Screen scroll hasHeader>
      <Text variant="h1" style={styles.title}>{t('live.title')}</Text>

      <View style={styles.statusLine}>
        <View style={[styles.dot, { backgroundColor: measuring ? colors.success : colors.textMuted }]} />
        <Text variant="caption" color={colors.textSecondary}>
          {measuring ? t('live.measuringRealTime') : t('live.paused')} · {t('live.battery', { pct: status.batteryPct })}
        </Text>
      </View>

      <View style={styles.readouts}>
        <ReadoutCard
          label={t('live.temperature')}
          value={liveSample ? formatTemp(liveSample.temperature) : '--'}
          tint={colors.chartTemp}
          sample={liveSample}
        />
        <ReadoutCard
          label={t('live.ph')}
          value={liveSample ? formatPh(liveSample.ph) : '--'}
          tint={colors.chartPh}
          sample={liveSample}
        />
      </View>

      {liveSample?.artifact && (
        <Card variant="outlined" style={styles.hintCard}>
          <Text variant="caption" color={colors.textSecondary}>
            {t('live.motionHint')}
          </Text>
        </Card>
      )}

      <View style={{ height: rSpacing.lg }} />
      {measuring ? (
        <Button title={t('live.stopMeasuring')} onPress={stopMeasuring} variant="outline" size="lg" fullWidth />
      ) : (
        <Button title={t('live.startMeasuring')} onPress={startMeasuring} variant="primary" size="lg" fullWidth />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: rSpacing.lg, marginBottom: rSpacing.sm },
  statusLine: { flexDirection: 'row', alignItems: 'center', gap: rSpacing.xs, marginBottom: rSpacing.lg },
  dot: { width: moderateScale(8), height: moderateScale(8), borderRadius: moderateScale(4) },
  readouts: { flexDirection: 'row', gap: rSpacing.md },
  readoutCard: { flex: 1, alignItems: 'center', paddingVertical: rSpacing.lg },
  readoutValue: { fontSize: moderateScale(40), fontWeight: '800', marginVertical: rSpacing.sm },
  stateChip: { paddingHorizontal: rSpacing.sm, paddingVertical: moderateScale(4), borderRadius: rBorderRadius.full },
  hintCard: { marginTop: rSpacing.md, backgroundColor: colors.warning + '10', borderColor: colors.warning + '40' },
});
