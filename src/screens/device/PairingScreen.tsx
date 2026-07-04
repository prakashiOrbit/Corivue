import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Easing, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Screen } from '../../components/Screen';
import { Text } from '../../components/Text';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { colors, rSpacing, rBorderRadius } from '../../theme';
import { moderateScale } from '../../utils/responsive';
import { useDeviceStore } from '../../store';
import { useTranslation } from '../../i18n/useTranslation';
import type { DiscoveredDevice } from '../../types';

function signalLabelKey(rssi: number): string {
  if (rssi >= -55) return 'pairing.signalStrong';
  if (rssi >= -70) return 'pairing.signalGood';
  return 'pairing.signalWeak';
}

function ScanPulse() {
  const scale = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(scale, {
        toValue: 1,
        duration: 1800,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [scale]);

  const rings = [0, 0.5];
  return (
    <View style={styles.pulseWrap}>
      {rings.map((offset, i) => (
        <Animated.View
          key={i}
          style={[
            styles.pulseRing,
            {
              opacity: scale.interpolate({ inputRange: [0, 1], outputRange: [0.5, 0] }),
              transform: [
                { scale: scale.interpolate({ inputRange: [0, 1], outputRange: [0.4 + offset, 1.6 + offset] }) },
              ],
            },
          ]}
        />
      ))}
      <View style={styles.pulseCore}>
        <Icon name="deviceSearching" size={40} color={colors.primary} strokeWidth={1.5} />
      </View>
    </View>
  );
}

function DeviceRow({ device, onConnect, connecting }: { device: DiscoveredDevice; onConnect: () => void; connecting: boolean }) {
  const { t } = useTranslation();
  return (
    <TouchableOpacity activeOpacity={0.7} onPress={onConnect} disabled={connecting}>
      <Card variant="outlined" style={styles.deviceRow}>
        <View style={{ flex: 1 }}>
          <Text variant="bodyBold">{device.name}</Text>
          <Text variant="caption" color={colors.textSecondary}>
            {t('pairing.signal')} {t(signalLabelKey(device.rssi))} · {t('pairing.battery', { pct: device.batteryPct })}
          </Text>
        </View>
        {connecting ? (
          <ActivityIndicator color={colors.primary} />
        ) : (
          <View style={styles.connectPill}>
            <Text variant="captionBold" color={colors.primary}>{t('pairing.connect')}</Text>
          </View>
        )}
      </Card>
    </TouchableOpacity>
  );
}

export default function PairingScreen() {
  const nav = useNavigation<any>();
  const { t } = useTranslation();
  const { connectionState, discovered, error, scan, connect } = useDeviceStore();
  const connectingId = useRef<string | null>(null);

  useEffect(() => {
    scan();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (connectionState === 'connected') {
      nav.replace('InsertionGuide');
    }
  }, [connectionState, nav]);

  const isScanning = connectionState === 'scanning';
  const isConnecting = connectionState === 'connecting';

  const handleConnect = (id: string) => {
    connectingId.current = id;
    connect(id);
  };

  return (
    <Screen scroll hasHeader>
      <Text variant="h1" style={styles.title}>{t('pairing.title')}</Text>

      {isScanning && (
        <View style={styles.scanArea}>
          <ScanPulse />
          <Text variant="body" color={colors.textSecondary} center style={{ marginTop: rSpacing.lg }}>
            {t('pairing.searching')}
          </Text>
        </View>
      )}

      {!isScanning && (
        <>
          {error && (
            <Card variant="outlined" style={styles.errorCard}>
              <Text variant="caption" color={colors.error}>{error}</Text>
            </Card>
          )}

          {discovered.length > 0 && (
            <>
              <Text variant="captionBold" color={colors.textSecondary} style={styles.sectionLabel}>
                {t('pairing.availableDevices')}
              </Text>
              {discovered.map((d) => (
                <DeviceRow
                  key={d.id}
                  device={d}
                  connecting={isConnecting && connectingId.current === d.id}
                  onConnect={() => handleConnect(d.id)}
                />
              ))}
            </>
          )}

          {discovered.length === 0 && !error && (
            <Text variant="body" color={colors.textSecondary} center style={{ marginTop: rSpacing.xl }}>
              {t('pairing.noDevices')}
            </Text>
          )}

          <View style={{ height: rSpacing.lg }} />
          <Button title={t('pairing.scanAgain')} onPress={scan} variant="outline" size="md" fullWidth />
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: rSpacing.lg, marginBottom: rSpacing.lg },
  scanArea: { alignItems: 'center', marginTop: rSpacing.xxl },
  pulseWrap: { width: moderateScale(180), height: moderateScale(180), alignItems: 'center', justifyContent: 'center' },
  pulseRing: {
    position: 'absolute',
    width: moderateScale(160),
    height: moderateScale(160),
    borderRadius: moderateScale(80),
    backgroundColor: colors.primaryLight,
  },
  pulseCore: {
    width: moderateScale(96),
    height: moderateScale(96),
    borderRadius: moderateScale(48),
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  sectionLabel: { marginBottom: rSpacing.sm, letterSpacing: 0.5 },
  deviceRow: { flexDirection: 'row', alignItems: 'center', marginBottom: rSpacing.sm },
  connectPill: {
    paddingHorizontal: rSpacing.md,
    paddingVertical: rSpacing.xs,
    borderRadius: rBorderRadius.full,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  errorCard: { marginBottom: rSpacing.md, borderColor: colors.error + '55', backgroundColor: colors.error + '10' },
});
