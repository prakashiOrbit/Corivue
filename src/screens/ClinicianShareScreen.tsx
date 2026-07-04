import React, { useState } from 'react';
import { View, StyleSheet, Share, Alert, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Screen } from '../components/Screen';
import { Text } from '../components/Text';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { colors, rSpacing } from '../theme';
import { moderateScale } from '../utils/responsive';
import { useProfile } from '../hooks/useProfile';
import { useCurrentCycleState } from '../hooks/useCycle';
import { useLatestReading } from '../hooks/useReadings';
import { buildFhirBundle } from '../utils/fhir';
import { formatTemp, formatPh } from '../utils/formatters';
import { useTranslation } from '../i18n/useTranslation';

export default function ClinicianShareScreen() {
  const { t } = useTranslation();
  const { data: profile, isLoading } = useProfile();
  const { data: cycle } = useCurrentCycleState();
  const { data: latestTemp } = useLatestReading('TEMP');
  const { data: latestPh } = useLatestReading('PH');
  const [showRaw, setShowRaw] = useState(false);

  if (isLoading || !profile) {
    return (
      <Screen hasHeader>
        <View style={styles.centered}><ActivityIndicator size="large" color={colors.primary} /></View>
      </Screen>
    );
  }

  const bundle = buildFhirBundle(profile, cycle, latestTemp, latestPh);
  const json = JSON.stringify(bundle, null, 2);

  const onShare = async () => {
    try {
      await Share.share({ message: json, title: 'Corivue clinical summary (FHIR)' });
    } catch {
      Alert.alert(t('clinician.shareFailedTitle'), t('clinician.shareFailedBody'));
    }
  };

  return (
    <Screen scroll hasHeader>
      <Text variant="body" color={colors.textSecondary} style={styles.intro}>
        {t('clinician.intro')}
      </Text>

      <Text variant="captionBold" color={colors.textSecondary} style={styles.section}>{t('clinician.summary')}</Text>
      <Card variant="elevated">
        <Row label={t('clinician.patient')} value={profile.name} />
        <Row label={t('clinician.cycle')} value={cycle ? `${cap(cycle.phase)} · day ${cycle.dayOfCycle}/${cycle.cycleLength}` : '--'} />
        <Row label={t('clinician.latestTemp')} value={latestTemp ? formatTemp(latestTemp.value) : '--'} />
        <Row label={t('clinician.latestPh')} value={latestPh ? formatPh(latestPh.value) : '--'} />
      </Card>

      <TouchableOpacity onPress={() => setShowRaw((v) => !v)} style={styles.toggleRaw}>
        <Text variant="captionBold" color={colors.primary}>
          {showRaw ? t('clinician.hideFhir') : t('clinician.viewFhir')}
        </Text>
      </TouchableOpacity>
      {showRaw && (
        <Card variant="outlined" style={styles.rawCard}>
          <ScrollView horizontal showsHorizontalScrollIndicator>
            <Text variant="small" color={colors.textSecondary} style={styles.code}>{json}</Text>
          </ScrollView>
        </Card>
      )}

      <View style={{ height: rSpacing.lg }} />
      <Button title={t('clinician.share')} onPress={onShare} variant="primary" size="lg" fullWidth />
      <View style={{ height: rSpacing.lg }} />
    </Screen>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text variant="body" color={colors.textSecondary}>{label}</Text>
      <Text variant="bodyBold">{value}</Text>
    </View>
  );
}

function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const styles = StyleSheet.create({
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  intro: { marginTop: rSpacing.md, marginBottom: rSpacing.md },
  section: { letterSpacing: 0.5, marginBottom: rSpacing.sm },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: rSpacing.xs },
  toggleRaw: { paddingVertical: rSpacing.md },
  rawCard: { backgroundColor: colors.backgroundDark },
  code: { fontFamily: 'Courier', color: colors.textDark, lineHeight: moderateScale(16) },
});
