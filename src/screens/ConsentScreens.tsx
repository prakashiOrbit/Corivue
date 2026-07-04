import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, rSpacing, rTypography, rBorderRadius, shadows } from '../theme';
import { moderateScale } from '../utils/responsive';
import { Button } from '../components/Button';
import { Screen } from '../components/Screen';
import { Icon } from '../components/Icon';
import { useTranslation } from '../i18n/useTranslation';
import type { ConsentState } from '../types';

interface Props {
  onComplete: (consents: ConsentState) => void;
}

const initialConsents: ConsentState = {
  dataSharing: true,
  reproductiveHealth: true,
  clinicianShare: false,
  analytics: false,
};

export default function ConsentScreens({ onComplete }: Props) {
  const nav = useNavigation<any>();
  const { t } = useTranslation();
  const [consents, setConsents] = useState<ConsentState>(initialConsents);

  const consentItems: { key: keyof ConsentState; title: string; body: string }[] = [
    {
      key: 'dataSharing',
      title: t('onboarding.consent.dataUseTitle'),
      body: t('onboarding.consent.dataUseBody'),
    },
    {
      key: 'reproductiveHealth',
      title: t('onboarding.consent.reproTitle'),
      body: t('onboarding.consent.reproBody'),
    },
    {
      key: 'clinicianShare',
      title: t('onboarding.consent.clinicianTitle'),
      body: t('onboarding.consent.clinicianBody'),
    },
  ];

  const toggle = (key: keyof ConsentState) => {
    setConsents((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <Screen scroll>
      <View style={styles.content}>
        <TouchableOpacity onPress={() => nav.goBack()} hitSlop={12} style={styles.backBtn}>
          <Icon name="chevronLeft" size={26} color={colors.primary} />
        </TouchableOpacity>
        <Text style={styles.stepIndicator}>{t('onboarding.consent.step')}</Text>
        <Text style={styles.title}>{t('onboarding.consent.title')}</Text>
        <Text style={styles.subtitle}>
          {t('onboarding.consent.subtitle')}
        </Text>

        <View style={styles.cards}>
          {consentItems.map((item) => (
            <View key={item.key} style={styles.card}>
              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDesc}>{item.body}</Text>
              </View>
              <Switch
                value={consents[item.key]}
                onValueChange={() => toggle(item.key)}
                trackColor={{ false: colors.border, true: colors.primaryLight }}
                thumbColor={consents[item.key] ? colors.primary : colors.textMuted}
              />
            </View>
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        <Button
          title={t('onboarding.consent.complete')}
          onPress={() => onComplete(consents)}
          variant="primary"
          size="lg"
          fullWidth
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: rSpacing.md, paddingTop: rSpacing.lg, flex: 1 },
  backBtn: { marginBottom: rSpacing.sm },
  stepIndicator: { ...rTypography.caption, color: colors.primary, marginBottom: rSpacing.xs },
  title: { ...rTypography.h1, color: colors.text, marginBottom: rSpacing.xs },
  subtitle: { ...rTypography.body, color: colors.textSecondary, marginBottom: rSpacing.xl },
  cards: { gap: rSpacing.md },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: rBorderRadius.md,
    padding: rSpacing.md,
    ...shadows.sm,
  },
  cardBody: { flex: 1, marginRight: rSpacing.md },
  cardTitle: { ...rTypography.bodyBold, color: colors.text, marginBottom: rSpacing.xs },
  cardDesc: { ...rTypography.caption, color: colors.textSecondary, lineHeight: moderateScale(18) },
  footer: { paddingHorizontal: rSpacing.md, paddingVertical: rSpacing.lg },
});
