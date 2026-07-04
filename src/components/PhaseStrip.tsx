import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from './Text';
import { colors, rSpacing, rBorderRadius } from '../theme';
import { useTranslation } from '../i18n/useTranslation';
import type { CyclePhase } from '../types';

export interface PhaseSegment {
  phase: CyclePhase;
  weight: number;
}

/**
 * Horizontal cycle-phase timeline aligned left→right (oldest→newest) with the chart
 * above it — the "phase overlay". Each segment is weighted by how many readings fall
 * in that phase across the visible range. Fertile/ovulation is highlighted.
 */
export function PhaseStrip({ segments }: { segments: PhaseSegment[] }) {
  const { t } = useTranslation();
  const total = segments.reduce((s, seg) => s + seg.weight, 0) || 1;
  const present = Array.from(new Set(segments.map((s) => s.phase)));
  const phaseLabels: Record<CyclePhase, string> = {
    menstrual: t('phase.menstrual'),
    follicular: t('phase.follicular'),
    ovulation: t('phase.fertile'),
    luteal: t('phase.luteal'),
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.bar}>
        {segments.map((seg, i) => (
          <View
            key={`${seg.phase}-${i}`}
            style={{
              flex: seg.weight / total,
              backgroundColor: colors.phase[seg.phase],
            }}
          />
        ))}
      </View>
      <View style={styles.legend}>
        {present.map((phase) => (
          <View key={phase} style={styles.legendItem}>
            <View style={[styles.swatch, { backgroundColor: colors.phase[phase] }]} />
            <Text variant="small" color={colors.textSecondary}>{phaseLabels[phase]}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: rSpacing.sm },
  bar: {
    flexDirection: 'row',
    height: 10,
    borderRadius: rBorderRadius.full,
    overflow: 'hidden',
  },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: rSpacing.md,
    marginTop: rSpacing.sm,
  },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  swatch: { width: 10, height: 10, borderRadius: 3 },
});
