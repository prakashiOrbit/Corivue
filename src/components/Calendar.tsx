import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import dayjs, { Dayjs } from 'dayjs';
import { Text } from './Text';
import { Icon } from './Icon';
import { colors, rSpacing } from '../theme';
import { moderateScale } from '../utils/responsive';
import { phaseForDate } from '../utils/cycleMath';

interface CalendarProps {
  month: Dayjs;
  lastPeriodDate: string;
  cycleLength: number;
  logDates: Set<string>;
  selectedDate: string;
  onSelectDate: (date: string) => void;
  onPrev: () => void;
  onNext: () => void;
}

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

function phaseTint(phase: string): string {
  if (phase === 'menstrual') return colors.phase.menstrual + '2E';
  if (phase === 'ovulation') return colors.phase.ovulation + '2E';
  return 'transparent';
}

export function Calendar({
  month, lastPeriodDate, cycleLength, logDates, selectedDate, onSelectDate, onPrev, onNext,
}: CalendarProps) {
  const startOfMonth = month.startOf('month');
  const daysInMonth = month.daysInMonth();
  const leading = startOfMonth.day();
  const today = dayjs().format('YYYY-MM-DD');

  const cells: (number | null)[] = [];
  for (let i = 0; i < leading; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <View>
      <View style={styles.header}>
        <TouchableOpacity onPress={onPrev} hitSlop={12}>
          <Icon name="chevronLeft" size={22} color={colors.primary} />
        </TouchableOpacity>
        <Text variant="bodyBold">{month.format('MMMM YYYY')}</Text>
        <TouchableOpacity onPress={onNext} hitSlop={12}>
          <Icon name="chevronRight" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.weekRow}>
        {WEEKDAYS.map((w, i) => (
          <View key={i} style={styles.weekCell}>
            <Text variant="small" color={colors.textMuted} center>{w}</Text>
          </View>
        ))}
      </View>

      <View style={styles.grid}>
        {cells.map((d, i) => {
          if (d === null) return <View key={i} style={styles.cell} />;
          const dateStr = month.date(d).format('YYYY-MM-DD');
          const phase = phaseForDate(dateStr, lastPeriodDate, cycleLength);
          const isSelected = dateStr === selectedDate;
          const isToday = dateStr === today;
          const hasLog = logDates.has(dateStr);
          return (
            <TouchableOpacity
              key={i}
              style={styles.cell}
              onPress={() => onSelectDate(dateStr)}
              activeOpacity={0.7}
            >
              <View
                style={[
                  styles.dayInner,
                  { backgroundColor: phaseTint(phase) },
                  isSelected && styles.daySelected,
                  isToday && !isSelected && styles.dayToday,
                ]}
              >
                <Text
                  variant="caption"
                  color={isSelected ? colors.white : colors.text}
                >
                  {d}
                </Text>
              </View>
              {hasLog && <View style={[styles.logDot, isSelected && { backgroundColor: colors.white }]} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: rSpacing.md },
  weekRow: { flexDirection: 'row' },
  weekCell: { flex: 1, alignItems: 'center', paddingBottom: rSpacing.xs },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: `${100 / 7}%`, aspectRatio: 1, alignItems: 'center', justifyContent: 'center' },
  dayInner: {
    width: moderateScale(34),
    height: moderateScale(34),
    borderRadius: moderateScale(17),
    alignItems: 'center',
    justifyContent: 'center',
  },
  daySelected: { backgroundColor: colors.primary },
  dayToday: { borderWidth: 1.5, borderColor: colors.primary },
  logDot: {
    width: moderateScale(5),
    height: moderateScale(5),
    borderRadius: moderateScale(2.5),
    backgroundColor: colors.accent,
    marginTop: 2,
    position: 'absolute',
    bottom: moderateScale(4),
  },
});
