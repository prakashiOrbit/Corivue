import type { NotificationKind } from '../types';

/**
 * Abstraction over OS-level local notifications.
 *
 * Sprint 6 ships the in-app notification center + preferences + triggers. The actual
 * OS banner is delivered via **Notifee**, which is a native module — it is NOT yet
 * installed (that needs `@notifee/react-native` + `pod install` + a native rebuild,
 * planned alongside FCM in Sprint 8). Until then this is a safe no-op that logs, so
 * the app bundles and runs. The in-app center still works (it goes through
 * NotificationService, not this file).
 *
 * To make it real (Sprint 8):
 *   import notifee, { AndroidImportance } from '@notifee/react-native';
 *   await notifee.requestPermission();
 *   const channelId = await notifee.createChannel({ id: 'shecan', name: 'Corivue' });
 *   await notifee.displayNotification({ title, body, android: { channelId, importance: AndroidImportance.DEFAULT } });
 */
export async function displayLocalNotification(
  kind: NotificationKind,
  title: string,
  body: string,
): Promise<void> {
  // eslint-disable-next-line no-console
  console.log(`[localNotifications] (${kind}) ${title} — ${body}`);
  // TODO(Sprint 8): deliver via Notifee (see module docblock).
}
