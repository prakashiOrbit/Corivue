import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Screen } from '../../components/Screen';
import { Text } from '../../components/Text';
import { Button } from '../../components/Button';
import { Icon, type IconName } from '../../components/Icon';
import { colors, rSpacing } from '../../theme';
import { moderateScale } from '../../utils/responsive';
import { useTranslation } from '../../i18n/useTranslation';

interface Step {
  icon: IconName;
  key: string;
}

const STEPS: Step[] = [
  { icon: 'soap', key: 'step1' },
  { icon: 'checkCircle', key: 'step2' },
  { icon: 'flower', key: 'step3' },
  { icon: 'wifi', key: 'step4' },
];

export default function InsertionGuideScreen() {
  const nav = useNavigation<any>();
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  const next = () => {
    if (isLast) {
      nav.navigate('DeviceHome');
    } else {
      setStep((s) => s + 1);
    }
  };

  return (
    <Screen hasHeader>
      <View style={styles.container}>
        <View style={styles.progress}>
          {STEPS.map((_, i) => (
            <View
              key={i}
              style={[styles.progressDot, i === step && styles.progressDotActive]}
            />
          ))}
        </View>

        <View style={styles.content}>
          <View style={styles.iconWrap}>
            <Icon name={current.icon} size={64} color={colors.primary} strokeWidth={1.5} />
          </View>
          <Text variant="caption" color={colors.primary} center style={styles.stepLabel}>
            {t('insertion.stepCounter', { n: step + 1, total: STEPS.length })}
          </Text>
          <Text variant="h2" center style={styles.stepTitle}>{t(`insertion.${current.key}Title`)}</Text>
          <Text variant="body" color={colors.textSecondary} center style={styles.stepBody}>
            {t(`insertion.${current.key}Body`)}
          </Text>
        </View>

        <View style={styles.footer}>
          <Button title={isLast ? t('insertion.gotIt') : t('insertion.next')} onPress={next} variant="primary" size="lg" fullWidth />
          {!isLast && (
            <>
              <View style={{ height: rSpacing.sm }} />
              <Button title={t('insertion.skip')} onPress={() => nav.navigate('DeviceHome')} variant="ghost" size="md" fullWidth />
            </>
          )}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: rSpacing.lg },
  progress: { flexDirection: 'row', justifyContent: 'center', gap: rSpacing.xs, marginBottom: rSpacing.xl },
  progressDot: { width: moderateScale(8), height: moderateScale(8), borderRadius: moderateScale(4), backgroundColor: colors.border },
  progressDotActive: { backgroundColor: colors.primary, width: moderateScale(24) },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: rSpacing.lg },
  iconWrap: { marginBottom: rSpacing.lg },
  stepLabel: { letterSpacing: 1, marginBottom: rSpacing.sm },
  stepTitle: { marginBottom: rSpacing.md },
  stepBody: { paddingHorizontal: rSpacing.md, lineHeight: moderateScale(24) },
  footer: { paddingHorizontal: rSpacing.md, paddingBottom: rSpacing.lg },
});
