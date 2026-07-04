import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuthStore, useOnboardingStore } from '../store';
import { ProfileService, ConsentService } from '../services';
import { Icon, type IconName } from '../components/Icon';
import { colors } from '../theme';
import { useTranslation } from '../i18n/useTranslation';
import HomeScreen from '../screens/HomeScreen';
import TrendsScreen from '../screens/TrendsScreen';
import LogScreen from '../screens/LogScreen';
import DeviceStack from './DeviceStack';
import MoreScreen from '../screens/MoreScreen';
import WelcomeCarousel from '../screens/WelcomeCarousel';
import SignUpScreen from '../screens/SignUpScreen';
import ProfileSetupScreen from '../screens/ProfileSetupScreen';
import ConsentScreens from '../screens/ConsentScreens';
import NotificationsScreen from '../screens/NotificationsScreen';
import NotificationSettingsScreen from '../screens/NotificationSettingsScreen';
import PrivacyScreen from '../screens/PrivacyScreen';
import ClinicianShareScreen from '../screens/ClinicianShareScreen';
import ProfileEditScreen from '../screens/ProfileEditScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const AuthStack = createNativeStackNavigator();

const TAB_ICONS: Record<string, IconName> = {
  Home: 'home',
  Trends: 'trends',
  Log: 'log',
  Device: 'device',
  More: 'more',
};

// Fixed icon + label content area (unaffected by safe-area insets) — this is
// the space the tab bar needs on a device with no system nav bar overlap.
const TAB_BAR_CONTENT_HEIGHT = 60;
const TAB_BAR_CONTENT_PADDING = 8;

function MainTabs() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  // The app draws edge-to-edge on Android (enforced by the OS on targetSdk
  // 35+ regardless of the project's edgeToEdgeEnabled setting), so the tab
  // bar sits underneath the system nav bar / gesture pill unless we add its
  // inset as EXTRA space below the icon/label content — not by shrinking the
  // content's own padding, which just squeezes/clips the icons and labels.
  const bottomInset = insets.bottom;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => <Icon name={TAB_ICONS[route.name] ?? 'more'} color={color} size={size} />,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          paddingTop: TAB_BAR_CONTENT_PADDING,
          paddingBottom: TAB_BAR_CONTENT_PADDING + bottomInset,
          paddingLeft: insets.left,
          paddingRight: insets.right,
          height: TAB_BAR_CONTENT_HEIGHT + bottomInset,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: t('tabs.home') }} />
      <Tab.Screen name="Trends" component={TrendsScreen} options={{ tabBarLabel: t('tabs.trends') }} />
      <Tab.Screen name="Log" component={LogScreen} options={{ tabBarLabel: t('tabs.log') }} />
      <Tab.Screen name="Device" component={DeviceStack} options={{ tabBarLabel: t('tabs.device') }} />
      <Tab.Screen name="More" component={MoreScreen} options={{ tabBarLabel: t('tabs.more') }} />
    </Tab.Navigator>
  );
}

function AuthNavigator() {
  const { login, completeOnboarding } = useAuthStore();
  const { signup, profile, setSignup, setProfile } = useOnboardingStore();

  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="Carousel">
        {(props) => <WelcomeCarousel onComplete={() => props.navigation.navigate('SignUp')} />}
      </AuthStack.Screen>
      <AuthStack.Screen name="SignUp">
        {(props) => (
          <SignUpScreen
            onSignUp={(name, email) => {
              setSignup({ name, email });
              props.navigation.navigate('ProfileSetup');
            }}
          />
        )}
      </AuthStack.Screen>
      <AuthStack.Screen name="ProfileSetup">
        {(props) => (
          <ProfileSetupScreen
            name={signup.name}
            onComplete={(data) => {
              setProfile(data);
              props.navigation.navigate('Consent');
            }}
          />
        )}
      </AuthStack.Screen>
      <AuthStack.Screen name="Consent">
        {() => (
          <ConsentScreens
            onComplete={async (consents) => {
              const userId = `user-${Date.now()}`;
              // Persist the collected profile + consent BEFORE flipping auth, so the
              // dashboard's read path reflects what the user entered.
              await ProfileService.saveProfile(userId, {
                id: userId,
                name: signup.name,
                gender: 'female',
                birthDate: profile.birthDate,
                avgCycleLength: profile.avgCycleLength,
                lastPeriodDate: profile.lastPeriodDate,
              });
              await ConsentService.updateConsent(userId, consents);
              await login(userId);
              await completeOnboarding();
            }}
          />
        )}
      </AuthStack.Screen>
    </AuthStack.Navigator>
  );
}

function SplashScreen() {
  return (
    <View style={styles.splash}>
      <Icon name="flower" size={56} color={colors.primary} strokeWidth={1.5} />
      <Text style={styles.splashTitle}>Corivue</Text>
      <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 24 }} />
    </View>
  );
}

export default function Navigation() {
  const { isAuthenticated, isLoading, hasOnboarded } = useAuthStore();
  const { t } = useTranslation();

  if (isLoading) {
    return (
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Splash" component={SplashScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    );
  }

  const authed = isAuthenticated && hasOnboarded;

  const headerOptions = {
    headerShown: true,
    headerTintColor: colors.primary,
    headerStyle: { backgroundColor: colors.background },
    headerShadowVisible: false,
    contentStyle: { backgroundColor: colors.background },
  } as const;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {authed ? (
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="Notifications" component={NotificationsScreen} options={{ ...headerOptions, title: t('nav.notifications') }} />
            <Stack.Screen name="NotificationSettings" component={NotificationSettingsScreen} options={{ ...headerOptions, title: t('nav.notificationSettings') }} />
            <Stack.Screen name="Privacy" component={PrivacyScreen} options={{ ...headerOptions, title: t('nav.privacy') }} />
            <Stack.Screen name="ClinicianShare" component={ClinicianShareScreen} options={{ ...headerOptions, title: t('nav.clinicianShare') }} />
            <Stack.Screen name="ProfileEdit" component={ProfileEditScreen} options={{ ...headerOptions, title: t('nav.editProfile') }} />
            <Stack.Screen name="Settings" component={SettingsScreen} options={{ ...headerOptions, title: t('nav.settings') }} />
          </>
        ) : (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  splash: { flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' },
  splashTitle: { fontSize: 32, fontWeight: '700', color: colors.primary, marginTop: 8 },
});
