import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, rSpacing, rTypography, rBorderRadius } from '../theme';
import { moderateScale } from '../utils/responsive';
import { Button } from '../components/Button';
import { Screen } from '../components/Screen';
import { LanguagePicker } from '../components/LanguagePicker';
import { Icon } from '../components/Icon';
import { useTranslation } from '../i18n/useTranslation';

interface Props {
  onSignUp: (name: string, email: string) => void;
}

export default function SignUpScreen({ onSignUp }: Props) {
  const nav = useNavigation<any>();
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const validate = () => {
    const e: typeof errors = {};
    if (!name.trim()) e.name = t('auth.required');
    if (!email.trim()) e.email = t('auth.required');
    else if (!email.includes('@')) e.email = t('auth.invalidEmail');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSignUp = () => {
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      onSignUp(name.trim(), email.trim());
    }, 500);
  };

  return (
    <Screen>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.topRow}>
          <TouchableOpacity onPress={() => nav.goBack()} hitSlop={12} style={styles.backBtn}>
            <Icon name="chevronLeft" size={26} color={colors.primary} />
          </TouchableOpacity>
          <LanguagePicker />
        </View>

        <View style={styles.content}>
          <View style={styles.iconWrap}>
            <Icon name="flower" size={40} color={colors.primary} strokeWidth={1.5} />
          </View>
          <Text style={styles.title}>{t('auth.createAccount')}</Text>
          <Text style={styles.subtitle}>{t('auth.subtitle')}</Text>

          <View style={styles.form}>
            <View style={styles.field}>
              <Text style={styles.label}>{t('auth.name')}</Text>
              <TextInput
                style={[styles.input, errors.name && styles.inputError]}
                value={name}
                onChangeText={(v) => { setName(v); setErrors((e) => ({ ...e, name: undefined })); }}
                placeholder={t('auth.namePlaceholder')}
                placeholderTextColor={colors.textMuted}
              />
              {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>{t('auth.email')}</Text>
              <TextInput
                style={[styles.input, errors.email && styles.inputError]}
                value={email}
                onChangeText={(v) => { setEmail(v); setErrors((e) => ({ ...e, email: undefined })); }}
                placeholder={t('auth.emailPlaceholder')}
                placeholderTextColor={colors.textMuted}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Button
            title={t('auth.signUp')}
            onPress={handleSignUp}
            variant="primary"
            size="lg"
            fullWidth
            loading={loading}
          />
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: rSpacing.md, paddingTop: rSpacing.sm },
  backBtn: { padding: rSpacing.xs },
  content: { flex: 1, justifyContent: 'center', paddingHorizontal: rSpacing.lg },
  iconWrap: { alignItems: 'center', marginBottom: rSpacing.md },
  title: { ...rTypography.h2, color: colors.text, textAlign: 'center', marginBottom: rSpacing.xs },
  subtitle: { ...rTypography.body, color: colors.textSecondary, textAlign: 'center', marginBottom: rSpacing.xl },
  form: { gap: rSpacing.md },
  field: { gap: rSpacing.xs },
  label: { ...rTypography.captionBold, color: colors.text },
  input: {
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: rBorderRadius.md,
    padding: rSpacing.md,
    fontSize: moderateScale(16),
    color: colors.text,
    backgroundColor: colors.surface,
  },
  inputError: { borderColor: colors.error },
  errorText: { ...rTypography.small, color: colors.error },
  footer: { paddingHorizontal: rSpacing.md, paddingBottom: rSpacing.xxl },
});
