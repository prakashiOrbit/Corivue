import { useCallback, useEffect, useRef } from 'react';
import { useCurrentCycleState } from './useCycle';
import { useDeviceStatus } from './useDevice';
import { useAddNotification } from './useNotifications';
import { useNotificationPrefsStore } from '../store';
import { displayLocalNotification } from '../services/localNotifications';
import type { NotificationKind } from '../types';

/**
 * Watches cycle + device state and raises notifications (in-app center via
 * NotificationService + OS banner via the Notifee abstraction), respecting the
 * user's per-category preferences. Deduped per app session via a ref so a given
 * event fires once. Mounted once, on the Home screen.
 */
export function useNotificationTriggers() {
  const { data: cycle } = useCurrentCycleState();
  const status = useDeviceStatus();
  const addNotification = useAddNotification();
  const prefs = useNotificationPrefsStore();
  const fired = useRef<Set<string>>(new Set());
  const addMutate = addNotification.mutate;

  const fire = useCallback(
    (key: string, kind: NotificationKind, title: string, body: string) => {
      if (fired.current.has(key)) return;
      if (!prefs.enabledFor(kind)) return;
      fired.current.add(key);
      addMutate({ kind, title, body });
      displayLocalNotification(kind, title, body);
    },
    [prefs, addMutate],
  );

  // Fertile window
  useEffect(() => {
    if (cycle && cycle.phase === 'ovulation') {
      fire(
        `fertile-${cycle.ovulationDate}`,
        'fertile',
        'Fertile window',
        'You are in your fertile window — a good time to track temperature and pH.',
      );
    }
  }, [cycle, fire]);

  // Low battery
  useEffect(() => {
    if (status.connected && status.batteryPct > 0 && status.batteryPct <= 20) {
      fire(
        'battery-low',
        'battery',
        'Low battery',
        `Your Corivue sensor is at ${status.batteryPct}%. Please recharge soon.`,
      );
    }
  }, [status.connected, status.batteryPct, fire]);
}
