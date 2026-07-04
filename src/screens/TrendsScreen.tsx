import React, { useMemo, useState } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { Screen } from '../components/Screen';
import { Text } from '../components/Text';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Segmented } from '../components/Segmented';
import { PhaseStrip, PhaseSegment } from '../components/PhaseStrip';
import { TrendChart } from '../components/TrendChart';
import { Icon } from '../components/Icon';
import { colors, rSpacing } from '../theme';
import { moderateScale } from '../utils/responsive';
import { useTemperatureTrend, usePhTrend } from '../hooks/useReadings';
import { useProfile } from '../hooks/useProfile';
import { phaseForDate } from '../utils/cycleMath';
import { formatDate, formatTime, formatTemp, formatPh } from '../utils/formatters';
import { useTranslation } from '../i18n/useTranslation';
import type { CyclePhase, MetricType, Reading } from '../types';

type Range = 'cycle' | '3cycles' | 'all';

const EMPTY_READINGS: Reading[] = [];

function buildSegments(readings: Reading[], lpd: string, len: number): PhaseSegment[] {
  const segments: PhaseSegment[] = [];
  readings.forEach((r) => {
    const phase = phaseForDate(r.timestamp, lpd, len);
    const last = segments[segments.length - 1];
    if (last && last.phase === phase) last.weight += 1;
    else segments.push({ phase, weight: 1 });
  });
  return segments;
}

export default function TrendsScreen() {
  const { t } = useTranslation();
  const [metric, setMetric] = useState<MetricType>('TEMP');
  const [range, setRange] = useState<Range>('cycle');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const METRIC_OPTIONS = [
    { label: t('trends.metric.temperature'), value: 'TEMP' as MetricType },
    { label: t('trends.metric.ph'), value: 'PH' as MetricType },
  ];
  const RANGE_OPTIONS = [
    { label: t('trends.range.cycle'), value: 'cycle' as Range },
    { label: t('trends.range.3cycles'), value: '3cycles' as Range },
    { label: t('trends.range.all'), value: 'all' as Range },
  ];

  const phaseNames: Record<CyclePhase, string> = {
    menstrual: t('phase.menstrual'),
    follicular: t('phase.follicular'),
    ovulation: t('phase.ovulation'),
    luteal: t('phase.luteal'),
  };

  const { data: profile } = useProfile();
  const cycleLength = profile?.avgCycleLength ?? 28;
  const days = range === 'cycle' ? cycleLength : range === '3cycles' ? cycleLength * 3 : undefined;

  const tempQuery = useTemperatureTrend(days);
  const phQuery = usePhTrend(days);
  const query = metric === 'TEMP' ? tempQuery : phQuery;
  const readings = query.data ?? EMPTY_READINGS;

  const segments = useMemo(
    () => (profile ? buildSegments(readings, profile.lastPeriodDate, cycleLength) : []),
    [readings, profile, cycleLength],
  );

  const isTemp = metric === 'TEMP';
  const chartColor = isTemp ? colors.chartTemp : colors.chartPh;
  const selected = selectedIndex != null ? readings[selectedIndex] : null;

  const changeMetric = (m: MetricType) => { setMetric(m); setSelectedIndex(null); };
  const changeRange = (r: Range) => { setRange(r); setSelectedIndex(null); };

  return (
    <Screen scroll>
      <Text variant="h1" style={styles.title}>{t('trends.title')}</Text>

      <Segmented options={METRIC_OPTIONS} value={metric} onChange={changeMetric} />
      <View style={{ height: rSpacing.sm }} />
      <Segmented options={RANGE_OPTIONS} value={range} onChange={changeRange} />

      <Card variant="elevated" style={styles.chartCard}>
        {query.isLoading ? (
          <View style={styles.stateBox}>
            <ActivityIndicator size="large" color={chartColor} />
            <Text variant="caption" color={colors.textSecondary} style={styles.stateText}>{t('trends.loading')}</Text>
          </View>
        ) : query.isError ? (
          <View style={styles.stateBox}>
            <Text variant="body" color={colors.error} center>{t('trends.error')}</Text>
      <View style={{ height: rSpacing.sm }} />
            <Button title="Retry" onPress={() => query.refetch()} variant="outline" size="sm" />
          </View>
        ) : readings.length === 0 ? (
          <View style={styles.stateBox}>
            <Icon name="trends" size={moderateScale(40)} color={colors.textMuted} strokeWidth={1.5} />
            <Text variant="body" color={colors.textSecondary} center style={styles.stateText}>
              {isTemp ? t('trends.empty.temp') : t('trends.empty.ph')}
            </Text>
          </View>
        ) : (
          <>
            <View style={styles.chartHeader}>
              <Text variant="h3">{isTemp ? t('trends.chart.temperature') : t('trends.chart.ph')}</Text>
              <Text variant="caption" color={colors.textMuted}>{t('trends.readingsCount', { count: readings.length })}</Text>
            </View>
            <TrendChart
              readings={readings}
              color={chartColor}
              selectedIndex={selectedIndex}
              onSelectIndex={setSelectedIndex}
            />
            <PhaseStrip segments={segments} />
          </>
        )}
      </Card>

      {selected && profile && (
        <Card variant="outlined" style={styles.detailCard}>
          <Text variant="captionBold" color={colors.textMuted}>{t('trends.selectedReading')}</Text>
          <View style={styles.detailRow}>
            <Text variant="h2" color={chartColor}>
              {isTemp ? formatTemp(selected.value) : formatPh(selected.value)}
            </Text>
            <View style={styles.detailMeta}>
              <Text variant="caption" color={colors.textSecondary}>
                {formatDate(selected.timestamp)} · {formatTime(selected.timestamp)}
              </Text>
              <Text variant="caption" color={colors.textSecondary}>
                {t('trends.phaseLabel', { phase: phaseNames[phaseForDate(selected.timestamp, profile.lastPeriodDate, cycleLength)] })}
              </Text>
              <Text variant="caption" color={selected.stable ? colors.success : colors.warning}>
                {selected.stable ? t('trends.stable') : t('trends.unsettled')}
              </Text>
            </View>
          </View>
        </Card>
      )}

      <View style={{ height: rSpacing.lg }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: rSpacing.lg, marginBottom: rSpacing.md },
  chartCard: { marginTop: rSpacing.md },
  chartHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  stateBox: { height: moderateScale(240), alignItems: 'center', justifyContent: 'center' },
  stateText: { marginTop: rSpacing.sm },
  detailCard: { marginTop: rSpacing.md },
  detailRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: rSpacing.sm },
  detailMeta: { alignItems: 'flex-end', gap: 2 },
});
