import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, rSpacing, rTypography, rBorderRadius } from '../theme';
import { moderateScale } from '../utils/responsive';
import { useCurrentCycleState } from '../hooks/useCycle';
import { useProfile } from '../hooks/useProfile';
import { useLatestReading } from '../hooks/useReadings';
import { useDeviceStatus } from '../hooks/useDevice';
import { useCurrentInsight, useDismissInsight } from '../hooks/useInsights';
import { useUnreadCount, useNotificationTriggers } from '../hooks';
import { getPhaseColor } from '../utils/cycleMath';
import { formatTemp, formatPh, formatRelative } from '../utils/formatters';
import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { CycleRing } from '../components/CycleRing';
import { Icon } from '../components/Icon';
import { useTranslation } from '../i18n/useTranslation';
import type { CyclePhase } from '../types';

function getGreetingKey(): string {
  const h = new Date().getHours();
  if (h < 12) return 'home.greeting.morning';
  if (h < 17) return 'home.greeting.afternoon';
  return 'home.greeting.evening';
}

export default function HomeScreen() {
  const { t } = useTranslation();
  const nav = useNavigation<any>();
  const phaseBadgeLabels: Record<CyclePhase, string> = {
    menstrual: t('phase.menstrual'),
    follicular: t('phase.follicular'),
    ovulation: t('phase.ovulation'),
    luteal: t('phase.luteal'),
  };
  const { data: cycle, isLoading: cycleLoading } = useCurrentCycleState();
  const { data: profile, isLoading: profileLoading } = useProfile();
  const { data: latestTemp } = useLatestReading('TEMP');
  const { data: latestPh } = useLatestReading('PH');
  const device = useDeviceStatus();
  const { data: insight } = useCurrentInsight();
  const dismissInsight = useDismissInsight();
  const { data: unreadCount = 0 } = useUnreadCount();
  useNotificationTriggers();

  if (cycleLoading || profileLoading) {
    return (
      <Screen>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loadingText}>{t('home.loading')}</Text>
        </View>
      </Screen>
    );
  }

  const name = profile?.name?.split(' ')[0] || 'there';

  return (
    <Screen scroll>
      {/* Greeting + notifications bell */}
      <View style={styles.headerRow}>
        <View style={styles.headerText}>
          <Text style={styles.greeting}>
            {t(getGreetingKey())}, {name}
          </Text>
          <Text style={styles.title}>{t('home.title')}</Text>
        </View>
        <TouchableOpacity style={styles.bell} onPress={() => nav.navigate('Notifications')} hitSlop={8}>
          <Icon name="bell" size={24} color={colors.text} />
          {unreadCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{unreadCount > 9 ? '9+' : unreadCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Cycle Ring */}
      {cycle && (
        <CycleRing
          dayOfCycle={cycle.dayOfCycle}
          cycleLength={cycle.cycleLength}
          phase={cycle.phase}
          fertileWindowStartDay={
            cycle.fertileWindow.start
              ? Math.max(1, Math.round(
                  (new Date(cycle.fertileWindow.start).getTime() -
                    new Date(new Date().getTime() - (cycle.dayOfCycle - 1) * 86400000).getTime()) /
                    86400000
                ))
              : 1
          }
          fertileWindowEndDay={
            cycle.fertileWindow.end
              ? Math.min(cycle.cycleLength, Math.round(
                  (new Date(cycle.fertileWindow.end).getTime() -
                    new Date(new Date().getTime() - (cycle.dayOfCycle - 1) * 86400000).getTime()) /
                    86400000
                ))
              : 1
          }
        />
      )}

      {/* Current Phase Card with Explanation */}
      {cycle && (
        <Card variant="elevated" style={styles.phaseCard}>
          <View style={styles.phaseCardHeader}>
            <View
              style={[styles.phaseBadge, { backgroundColor: getPhaseColor(cycle.phase) }]}
            >
              <Text style={styles.phaseBadgeText}>
                {phaseBadgeLabels[cycle.phase] ?? cycle.phase}
              </Text>
            </View>
            <Text style={styles.phaseDay}>
              {t('home.dayOf', { day: cycle.dayOfCycle, total: cycle.cycleLength })}
            </Text>
          </View>
          <Text style={styles.phaseTitle}>
            {t(`home.phase.${cycle.phase}.title`)}
          </Text>
          <Text style={styles.phaseExplanation}>
            {t(`home.phase.${cycle.phase}.body`)}
          </Text>
        </Card>
      )}

      {/* Predictions */}
      {cycle && (
        <Card variant="outlined" style={styles.predictionsCard}>
          <Text style={styles.sectionTitle}>{t('home.predictions')}</Text>
          <View style={styles.predictionRow}>
            <View style={styles.predictionItem}>
              <Text style={styles.predictionLabel}>{t('home.fertileWindow')}</Text>
              <Text style={styles.predictionValue}>
                {cycle.fertileWindow.start} – {cycle.fertileWindow.end}
              </Text>
            </View>
          </View>
          <View style={styles.predictionRow}>
            <View style={styles.predictionItem}>
              <Text style={styles.predictionLabel}>{t('home.ovulation')}</Text>
              <Text style={styles.predictionValue}>{cycle.ovulationDate}</Text>
            </View>
            <View style={styles.predictionItem}>
              <Text style={styles.predictionLabel}>{t('home.nextPeriod')}</Text>
              <Text style={styles.predictionValue}>{cycle.nextPeriodDate}</Text>
            </View>
          </View>
        </Card>
      )}

      {/* Today's Summary */}
      <Text style={styles.sectionTitle}>{t('home.today')}</Text>
      <View style={styles.readingsRow}>
        <Card variant="outlined" style={styles.readingCard}>
          <Text style={styles.readingLabel}>{t('home.temperature')}</Text>
          <Text style={[styles.readingValue, { color: colors.chartTemp }]}>
            {latestTemp ? formatTemp(latestTemp.value) : '--'}
          </Text>
          {latestTemp && (
            <Text style={styles.readingMeta}>{formatRelative(latestTemp.timestamp)}</Text>
          )}
        </Card>
        <Card variant="outlined" style={styles.readingCard}>
          <Text style={styles.readingLabel}>{t('home.ph')}</Text>
          <Text style={[styles.readingValue, { color: colors.chartPh }]}>
            {latestPh ? formatPh(latestPh.value) : '--'}
          </Text>
          {latestPh && (
            <Text style={styles.readingMeta}>{formatRelative(latestPh.timestamp)}</Text>
          )}
        </Card>
        <Card variant="outlined" style={styles.readingCard}>
          <Text style={styles.readingLabel}>{t('home.device')}</Text>
          <View style={styles.deviceStatusRow}>
            <View
              style={[
                styles.statusDot,
                { backgroundColor: device?.connected ? colors.success : colors.textMuted },
              ]}
            />
            <Text
              style={[
                styles.readingValue,
                { fontSize: moderateScale(14), color: device?.connected ? colors.success : colors.textMuted },
              ]}
            >
              {device?.connected ? t('home.connected') : t('home.offline')}
            </Text>
          </View>
          {device && (
            <Text style={styles.readingMeta}>{t('home.battery', { pct: device.batteryPct })}</Text>
          )}
        </Card>
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>{t('home.quickActions')}</Text>
      <View style={styles.actionsRow}>
        <Button
          title={t('home.logPeriod')}
          onPress={() => nav.navigate('Log')}
          variant="outline"
          size="sm"
        />
        <Button
          title={t('home.viewTrends')}
          onPress={() => nav.navigate('Trends')}
          variant="outline"
          size="sm"
        />
        <Button
          title={t('home.device')}
          onPress={() => nav.navigate('Device')}
          variant="outline"
          size="sm"
        />
      </View>

      {/* Insight Card */}
      {insight && !insight.dismissed && (
        <Card variant="elevated" style={styles.insightCard}>
          <View style={styles.insightHeader}>
            <View style={styles.insightIconWrap}>
              <Icon
                name={insight.severity === 'positive' ? 'sparkles' : insight.severity === 'warning' ? 'warning' : 'lightbulb'}
                size={22}
                color={insight.severity === 'positive' ? colors.success : insight.severity === 'warning' ? colors.warning : colors.primary}
              />
            </View>
            <View style={styles.insightHeaderText}>
              <Text style={styles.insightTitle}>{insight.title}</Text>
              <Text style={styles.insightBody}>{insight.body}</Text>
            </View>
          </View>
          <Button
            title={t('home.dismiss')}
            onPress={() => dismissInsight.mutate(insight.id)}
            variant="ghost"
            size="sm"
          />
        </Card>
      )}

      {/* Bottom spacing */}
      <View style={{ height: rSpacing.lg }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: rSpacing.sm, color: colors.textSecondary, ...rTypography.body },
  headerRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginTop: rSpacing.lg },
  headerText: { flex: 1 },
  greeting: { ...rTypography.h2, color: colors.text, marginBottom: rSpacing.xs },
  title: { ...rTypography.h1, color: colors.text, marginBottom: rSpacing.md },
  bell: { padding: rSpacing.xs },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    minWidth: moderateScale(16),
    height: moderateScale(16),
    borderRadius: moderateScale(8),
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: moderateScale(3),
  },
  badgeText: { color: colors.white, fontSize: moderateScale(10), fontWeight: '700' },
  phaseCard: { marginBottom: rSpacing.md },
  phaseCardHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: rSpacing.sm },
  phaseBadge: { paddingHorizontal: rSpacing.md, paddingVertical: rSpacing.xs, borderRadius: rBorderRadius.full },
  phaseBadgeText: { ...rTypography.captionBold, color: colors.white },
  phaseDay: { ...rTypography.body, color: colors.textSecondary },
  phaseTitle: { ...rTypography.h3, color: colors.text, marginBottom: rSpacing.xs },
  phaseExplanation: { ...rTypography.body, color: colors.textSecondary, lineHeight: moderateScale(22) },
  predictionsCard: { marginBottom: rSpacing.md },
  predictionRow: { marginBottom: rSpacing.sm },
  predictionItem: { flex: 1 },
  predictionLabel: { ...rTypography.caption, color: colors.textMuted, marginBottom: 2 },
  predictionValue: { ...rTypography.bodyBold, color: colors.text },
  sectionTitle: { ...rTypography.h3, color: colors.text, marginBottom: rSpacing.sm, marginTop: rSpacing.sm },
  readingsRow: { flexDirection: 'row', gap: rSpacing.sm },
  readingCard: { flex: 1, alignItems: 'center', paddingVertical: rSpacing.md },
  readingLabel: { ...rTypography.caption, color: colors.textMuted, marginBottom: rSpacing.xs },
  readingValue: { ...rTypography.h2, marginBottom: rSpacing.xs },
  readingMeta: { ...rTypography.small, color: colors.textMuted },
  deviceStatusRow: { flexDirection: 'row', alignItems: 'center', gap: rSpacing.xs, marginBottom: rSpacing.xs },
  statusDot: { width: moderateScale(8), height: moderateScale(8), borderRadius: moderateScale(4) },
  actionsRow: { flexDirection: 'row', gap: rSpacing.sm, flexWrap: 'wrap' },
  insightCard: { marginTop: rSpacing.md, backgroundColor: colors.warning + '10' },
  insightHeader: { flexDirection: 'row', marginBottom: rSpacing.sm },
  insightIconWrap: { marginRight: rSpacing.sm, marginTop: 2 },
  insightHeaderText: { flex: 1 },
  insightTitle: { ...rTypography.bodyBold, color: colors.text, marginBottom: 2 },
  insightBody: { ...rTypography.caption, color: colors.textSecondary, lineHeight: moderateScale(18) },
});
