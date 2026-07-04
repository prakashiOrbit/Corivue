import React, { useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DeviceHomeScreen from '../screens/device/DeviceHomeScreen';
import PairingScreen from '../screens/device/PairingScreen';
import InsertionGuideScreen from '../screens/device/InsertionGuideScreen';
import LiveReadingScreen from '../screens/device/LiveReadingScreen';
import CalibrationScreen from '../screens/device/CalibrationScreen';
import { useDeviceStore } from '../store';
import { colors } from '../theme';

const Stack = createNativeStackNavigator();

export default function DeviceStack() {
  const init = useDeviceStore((s) => s.init);

  useEffect(() => {
    init();
  }, [init]);

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerBackTitle: 'Back',
        headerTintColor: colors.primary,
        headerStyle: { backgroundColor: colors.background },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="DeviceHome" component={DeviceHomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Pairing" component={PairingScreen} options={{ title: 'Pair Device' }} />
      <Stack.Screen name="InsertionGuide" component={InsertionGuideScreen} options={{ title: 'How to Insert' }} />
      <Stack.Screen name="Live" component={LiveReadingScreen} options={{ title: 'Live Readings' }} />
      <Stack.Screen name="Calibration" component={CalibrationScreen} options={{ title: 'Calibration' }} />
    </Stack.Navigator>
  );
}
