import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, rSpacing, rTypography, rBorderRadius } from '../theme';
import { moderateScale } from '../utils/responsive';
import { Button } from '../components/Button';
import { Screen } from '../components/Screen';
import { Icon } from '../components/Icon';
import { useTranslation } from '../i18n/useTranslation';

interface Props {
  name: string;
  onComplete: (data: { birthDate: string; avgCycleLength: number; lastPeriodDate: string }) => void;
}

export default function ProfileSetupScreen({ name, onComplete }: Props) {
  const nav = useNavigation<any>();
  const { t } = useTranslation();
  const [dobD, setDobD] = useState('');
  const [dobM, setDobM] = useState('');
  const [dobY, setDobY] = useState('');
  const [cycleLen, setCycleLen] = useState('28');
  const [lpdD, setLpdD] = useState('');
  const [lpdM, setLpdM] = useState('');
  const [lpdY, setLpdY] = useState('');

  const pad2 = (v: string) => v.padStart(2, '0');

  const handleContinue = () => {
    const birthDate = `${dobY}-${pad2(dobM)}-${pad2(dobD)}`;
    const lastPeriod = `${lpdY}-${pad2(lpdM)}-${pad2(lpdD)}`;
    onComplete({
      birthDate,
      avgCycleLength: parseInt(cycleLen, 10) || 28,
      lastPeriodDate: lastPeriod,
    });
  };

  return (
    <Screen scroll>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.content}>
          <TouchableOpacity onPress={() => nav.goBack()} hitSlop={12} style={styles.backBtn}>
            <Icon name="chevronLeft" size={26} color={colors.primary} />
          </TouchableOpacity>
          <Text style={styles.stepIndicator}>{t('onboarding.profile.step')}</Text>
          <Text style={styles.title}>{t('onboarding.profile.title')}</Text>
          <Text style={styles.subtitle}>{t('onboarding.profile.subtitle', { name })}</Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('onboarding.profile.dateOfBirth')}</Text>
            <View style={styles.dateRow}>
              <TextInput style={styles.dateInput} value={dobD} onChangeText={setDobD} placeholder="DD" keyboardType="number-pad" maxLength={2} placeholderTextColor={colors.textMuted} />
              <Text style={styles.sep}>/</Text>
              <TextInput style={styles.dateInput} value={dobM} onChangeText={setDobM} placeholder="MM" keyboardType="number-pad" maxLength={2} placeholderTextColor={colors.textMuted} />
              <Text style={styles.sep}>/</Text>
              <TextInput style={[styles.dateInput, { flex: 2 }]} value={dobY} onChangeText={setDobY} placeholder="YYYY" keyboardType="number-pad" maxLength={4} placeholderTextColor={colors.textMuted} />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('onboarding.profile.avgCycleLength')}</Text>
            <View style={styles.cycleRow}>
              <TextInput
                style={styles.cycleInput}
                value={cycleLen}
                onChangeText={setCycleLen}
                keyboardType="number-pad"
                maxLength={2}
              />
              <Text style={styles.unit}>{t('onboarding.profile.days')}</Text>
            </View>
            <Text style={styles.hint}>{t('onboarding.profile.cycleHint')}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('onboarding.profile.lastPeriod')}</Text>
            <View style={styles.dateRow}>
              <TextInput style={styles.dateInput} value={lpdD} onChangeText={setLpdD} placeholder="DD" keyboardType="number-pad" maxLength={2} placeholderTextColor={colors.textMuted} />
              <Text style={styles.sep}>/</Text>
              <TextInput style={styles.dateInput} value={lpdM} onChangeText={setLpdM} placeholder="MM" keyboardType="number-pad" maxLength={2} placeholderTextColor={colors.textMuted} />
              <Text style={styles.sep}>/</Text>
              <TextInput style={[styles.dateInput, { flex: 2 }]} value={lpdY} onChangeText={setLpdY} placeholder="YYYY" keyboardType="number-pad" maxLength={4} placeholderTextColor={colors.textMuted} />
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Button title={t('onboarding.profile.continue')} onPress={handleContinue} variant="primary" size="lg" fullWidth />
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: rSpacing.md, paddingTop: rSpacing.lg },
  backBtn: { marginBottom: rSpacing.sm },
  stepIndicator: { ...rTypography.caption, color: colors.primary, marginBottom: rSpacing.xs },
  title: { ...rTypography.h1, color: colors.text, marginBottom: rSpacing.xs },
  subtitle: { ...rTypography.body, color: colors.textSecondary, marginBottom: rSpacing.xl },
  section: { marginBottom: rSpacing.lg },
  sectionTitle: { ...rTypography.bodyBold, color: colors.text, marginBottom: rSpacing.sm },
  dateRow: { flexDirection: 'row', alignItems: 'center', gap: rSpacing.xs },
  dateInput: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: rBorderRadius.md,
    padding: rSpacing.md,
    fontSize: moderateScale(18),
    color: colors.text,
    backgroundColor: colors.surface,
    textAlign: 'center',
  },
  sep: { ...rTypography.h3, color: colors.textMuted },
  cycleRow: { flexDirection: 'row', alignItems: 'center', gap: rSpacing.sm },
  cycleInput: {
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: rBorderRadius.md,
    padding: rSpacing.md,
    fontSize: moderateScale(24),
    fontWeight: '700',
    color: colors.text,
    backgroundColor: colors.surface,
    textAlign: 'center',
    width: moderateScale(100),
  },
  unit: { ...rTypography.body, color: colors.textSecondary },
  hint: { ...rTypography.caption, color: colors.textMuted, marginTop: rSpacing.xs },
  footer: { paddingHorizontal: rSpacing.md, paddingVertical: rSpacing.lg },
});
