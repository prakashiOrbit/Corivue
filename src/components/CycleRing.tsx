import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { colors, rSpacing, rTypography } from '../theme';
import { moderateScale } from '../utils/responsive';
import { useTranslation } from '../i18n/useTranslation';

interface CycleRingProps {
  dayOfCycle: number;
  cycleLength: number;
  phase: string;
  fertileWindowStartDay: number;
  fertileWindowEndDay: number;
  size?: number;
}

export function CycleRing({
  dayOfCycle,
  cycleLength,
  phase,
  fertileWindowStartDay,
  fertileWindowEndDay,
  size = moderateScale(240),
}: CycleRingProps) {
  const { t } = useTranslation();
  const strokeWidth = 28;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  const phaseColors: Record<string, string> = {
    menstrual: colors.phase.menstrual,
    follicular: colors.phase.follicular,
    ovulation: colors.phase.ovulation,
    luteal: colors.phase.luteal,
  };

  const segments = [
    { type: 'menstrual' as const, proportion: 5 / cycleLength },
    { type: 'follicular' as const, proportion: (cycleLength - 14 - 5) / cycleLength },
    { type: 'ovulation' as const, proportion: 2 / cycleLength },
    { type: 'luteal' as const, proportion: 12 / cycleLength },
  ];

  const markerAngleRad = ((dayOfCycle - 1) / cycleLength) * 2 * Math.PI - Math.PI / 2;
  const markerX = center + (radius - 2) * Math.cos(markerAngleRad);
  const markerY = center + (radius - 2) * Math.sin(markerAngleRad);

  const fwStart = (((fertileWindowStartDay - 1) / cycleLength) * circumference);
  const fwLength = ((fertileWindowEndDay - fertileWindowStartDay + 1) / cycleLength) * circumference;

  let accumulated = 0;
  const phaseLabel = t(`phase.${phase}`);

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={colors.border}
          strokeWidth={strokeWidth}
          fill="none"
        />

        {segments.map((seg) => {
          const length = seg.proportion * circumference;
          const offset = -accumulated * circumference;
          accumulated += seg.proportion;
          return (
            <Circle
              key={seg.type}
              cx={center}
              cy={center}
              r={radius}
              stroke={phaseColors[seg.type]}
              strokeWidth={strokeWidth}
              fill="none"
              strokeDasharray={`${length} ${circumference - length}`}
              strokeDashoffset={offset}
              strokeLinecap="butt"
              rotation={-90}
              origin={`${center}, ${center}`}
            />
          );
        })}

        {fertileWindowStartDay <= dayOfCycle && dayOfCycle <= fertileWindowEndDay && (
          <Circle
            cx={center}
            cy={center}
            r={radius + 6}
            stroke={colors.warning}
            strokeWidth={4}
            fill="none"
            strokeDasharray={`${fwLength} ${circumference - fwLength}`}
            strokeDashoffset={-fwStart}
            strokeLinecap="round"
            rotation={-90}
            origin={`${center}, ${center}`}
            opacity={0.6}
          />
        )}
      </Svg>

      <View style={styles.centerText}>
        <Text style={styles.dayNumber}>Day {dayOfCycle}</Text>
        <Text style={[styles.phaseLabel, { color: phaseColors[phase] || colors.text }]}>
          {phaseLabel}
        </Text>
        <Text style={styles.ofText}>of {cycleLength}</Text>
      </View>

      <View
        style={[
          styles.markerDot,
          {
            left: markerX - 6,
            top: markerY - 6,
            backgroundColor: phaseColors[phase] || colors.primary,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: rSpacing.md,
  },
  centerText: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayNumber: {
    fontSize: moderateScale(36),
    fontWeight: '800',
    color: colors.text,
  },
  phaseLabel: {
    fontSize: moderateScale(18),
    fontWeight: '600',
    marginTop: 2,
  },
  ofText: {
    fontSize: moderateScale(14),
    color: colors.textSecondary,
    marginTop: 2,
  },
  markerDot: {
    width: moderateScale(12),
    height: moderateScale(12),
    borderRadius: moderateScale(6),
    position: 'absolute',
  },
});
