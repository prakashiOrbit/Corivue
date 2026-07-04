import React from 'react';
import { View, useWindowDimensions, StyleSheet } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import dayjs from 'dayjs';
import { Text } from './Text';
import { colors, rSpacing } from '../theme';
import type { Reading } from '../types';

interface TrendChartProps {
  readings: Reading[];
  color: string;
  selectedIndex: number | null;
  onSelectIndex: (index: number) => void;
}

const CHART_HEIGHT = 200;

export function TrendChart({ readings, color, selectedIndex, onSelectIndex }: TrendChartProps) {
  const { width: screenWidth } = useWindowDimensions();
  const chartWidth = screenWidth - rSpacing.md * 2 - 44;

  const values = readings.map((r) => r.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  // Zoom the y-axis to a nice 0.5 grid so small (BBT-scale) shifts are visible.
  const yMin = Math.floor(min * 2) / 2;
  const yMax = Math.ceil(max * 2) / 2;
  const range = Math.max(0.5, yMax - yMin);
  const noOfSections = Math.min(6, Math.max(2, Math.round(range / 0.5)));

  const n = readings.length;
  const labelEvery = Math.max(1, Math.ceil(n / 6));
  const pointSpacing = Math.max(4, chartWidth / Math.max(1, n - 1));

  const data = readings.map((r, i) => ({
    value: r.value,
    label: i % labelEvery === 0 ? dayjs(r.timestamp).format('M/D') : undefined,
    dataPointColor: i === selectedIndex ? colors.text : color,
    dataPointRadius: i === selectedIndex ? 6 : 2.5,
  }));

  return (
    <View style={styles.wrap}>
      <LineChart
        data={data}
        width={chartWidth}
        height={CHART_HEIGHT}
        color={color}
        thickness={2}
        curved
        yAxisOffset={yMin}
        maxValue={range}
        noOfSections={noOfSections}
        showFractionalValues
        roundToDigits={1}
        initialSpacing={8}
        spacing={pointSpacing}
        rulesColor={colors.border}
        yAxisColor={colors.border}
        xAxisColor={colors.border}
        yAxisTextStyle={styles.axisText}
        xAxisLabelTextStyle={styles.xAxisText}
        dataPointsColor={color}
        dataPointsRadius={2.5}
        focusEnabled
        onPress={(_item: unknown, index: number) => onSelectIndex(index)}
      />
      <Text variant="small" color={colors.textMuted} center style={styles.hint}>
        Tap a point for details
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: rSpacing.md },
  axisText: { color: colors.textMuted, fontSize: 10 },
  xAxisText: { color: colors.textMuted, fontSize: 9 },
  hint: { marginTop: rSpacing.xs },
});
