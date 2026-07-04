import React, { useRef, useState } from 'react';
import { View, Text, FlatList, StyleSheet, useWindowDimensions, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { colors, rSpacing, rTypography } from '../theme';
import { moderateScale } from '../utils/responsive';
import { Button } from '../components/Button';
import { Screen } from '../components/Screen';
import { Icon, type IconName } from '../components/Icon';
import { useTranslation } from '../i18n/useTranslation';

interface Slide {
  icon: IconName;
  title: string;
  body: string;
}

interface Props {
  onComplete: () => void;
}

export default function WelcomeCarousel({ onComplete }: Props) {
  const { t } = useTranslation();
  const { width } = useWindowDimensions();
  const slides: Slide[] = [
    { icon: 'flower', title: t('onboarding.welcome.slide1Title'), body: t('onboarding.welcome.slide1Body') },
    { icon: 'lightbulb', title: t('onboarding.welcome.slide2Title'), body: t('onboarding.welcome.slide2Body') },
    { icon: 'device', title: t('onboarding.welcome.slide3Title'), body: t('onboarding.welcome.slide3Body') },
  ];
  const flatRef = useRef<FlatList>(null);
  const [index, setIndex] = useState(0);
  const isLast = index === slides.length - 1;

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / width);
    setIndex(idx);
  };

  const goNext = () => {
    if (isLast) {
      onComplete();
    } else {
      flatRef.current?.scrollToIndex({ index: index + 1, animated: true });
      setIndex(index + 1);
    }
  };

  const renderSlide = ({ item }: { item: Slide }) => (
    <View style={[styles.slide, { width }]}>
      <View style={styles.iconWrap}>
        <Icon name={item.icon} size={48} color={colors.primary} strokeWidth={1.5} />
      </View>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.body}>{item.body}</Text>
    </View>
  );

  return (
    <Screen>
      <View style={styles.skipContainer}>
        <Text style={styles.skip} onPress={onComplete}>
          {t('onboarding.welcome.skip')}
        </Text>
      </View>

      <FlatList
        ref={flatRef}
        data={slides}
        renderItem={renderSlide}
        keyExtractor={(_, i) => String(i)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScroll}
        scrollEventThrottle={16}
        bounces={false}
      />

      <View style={styles.footer}>
        <View style={styles.dots}>
          {slides.map((_, i) => (
            <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
          ))}
        </View>
        <Button
          title={isLast ? t('onboarding.welcome.getStarted') : t('onboarding.welcome.next')}
          onPress={goNext}
          variant="primary"
          size="lg"
          fullWidth
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  skipContainer: { alignItems: 'flex-end', paddingTop: rSpacing.md, paddingRight: rSpacing.sm },
  skip: { ...rTypography.body, color: colors.textMuted, padding: rSpacing.sm },
  slide: { justifyContent: 'center', alignItems: 'center', paddingHorizontal: rSpacing.xl },
  iconWrap: { marginBottom: rSpacing.lg },
  title: { ...rTypography.h2, color: colors.text, textAlign: 'center', marginBottom: rSpacing.md },
  body: { ...rTypography.body, color: colors.textSecondary, textAlign: 'center', lineHeight: moderateScale(24) },
  footer: { paddingHorizontal: rSpacing.md, paddingBottom: rSpacing.xxl, alignItems: 'center' },
  dots: { flexDirection: 'row', gap: moderateScale(8), marginBottom: rSpacing.lg },
  dot: { width: moderateScale(10), height: moderateScale(10), borderRadius: moderateScale(5), backgroundColor: colors.border },
  dotActive: { backgroundColor: colors.primary, width: moderateScale(24) },
});
