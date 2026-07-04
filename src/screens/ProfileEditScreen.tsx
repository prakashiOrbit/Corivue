import React, { useState } from 'react';
import { View, StyleSheet, TextInput, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import dayjs from 'dayjs';
import { Screen } from '../components/Screen';
import { Text } from '../components/Text';
import { Button } from '../components/Button';
import { colors, rSpacing, rBorderRadius } from '../theme';
import { moderateScale } from '../utils/responsive';
import { useProfile, useUpdateProfile } from '../hooks/useProfile';
import { useTranslation } from '../i18n/useTranslation';

export default function ProfileEditScreen() {
  const nav = useNavigation<any>();
  const { t } = useTranslation();
  const { data: profile, isLoading } = useProfile();
  const updateProfile = useUpdateProfile();

  const [name, setName] = useState(profile?.name ?? '');
  const [cycleLen, setCycleLen] = useState(String(profile?.avgCycleLength ?? 28));
  const [lpd, setLpd] = useState(profile?.lastPeriodDate ?? '');

  if (isLoading || !profile) {
    return (
      <Screen hasHeader><View style={styles.centered}><ActivityIndicator size="large" color={colors.primary} /></View></Screen>
    );
  }

  const onSave = () => {
    updateProfile.mutate(
      {
        ...profile,
        name: name.trim() || profile.name,
        avgCycleLength: parseInt(cycleLen, 10) || profile.avgCycleLength,
        lastPeriodDate: dayjs(lpd).isValid() ? dayjs(lpd).format('YYYY-MM-DD') : profile.lastPeriodDate,
      },
      { onSuccess: () => nav.goBack() },
    );
  };

  return (
    <Screen scroll hasHeader>
      <View style={styles.field}>
        <Text variant="captionBold" style={styles.label}>{t('profileEdit.name')}</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Your name" placeholderTextColor={colors.textMuted} />
      </View>

      <View style={styles.field}>
        <Text variant="captionBold" style={styles.label}>{t('profileEdit.cycleLength')}</Text>
        <TextInput style={styles.input} value={cycleLen} onChangeText={setCycleLen} keyboardType="number-pad" maxLength={2} />
      </View>

      <View style={styles.field}>
        <Text variant="captionBold" style={styles.label}>{t('profileEdit.lastPeriod')}</Text>
        <TextInput style={styles.input} value={lpd} onChangeText={setLpd} placeholder="YYYY-MM-DD" placeholderTextColor={colors.textMuted} autoCapitalize="none" />
        <Text variant="small" color={colors.textMuted} style={styles.hint}>{t('profileEdit.dateFormat')}</Text>
      </View>

      <View style={{ height: rSpacing.md }} />
      <Button title={t('profileEdit.save')} onPress={onSave} variant="primary" size="lg" fullWidth loading={updateProfile.isPending} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  field: { marginTop: rSpacing.lg },
  label: { marginBottom: rSpacing.sm },
  input: {
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: rBorderRadius.md,
    padding: rSpacing.md,
    fontSize: moderateScale(16),
    color: colors.text,
    backgroundColor: colors.surface,
  },
  hint: { marginTop: rSpacing.xs },
});
