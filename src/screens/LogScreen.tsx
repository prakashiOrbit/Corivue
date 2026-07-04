import React, { useMemo, useState } from 'react';
import { View, StyleSheet, Modal, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import dayjs from 'dayjs';
import { Screen } from '../components/Screen';
import { Text } from '../components/Text';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Chip } from '../components/Chip';
import { Calendar } from '../components/Calendar';
import { Icon, type IconName } from '../components/Icon';
import { colors, rSpacing, rBorderRadius } from '../theme';
import { moderateScale } from '../utils/responsive';
import { useProfile } from '../hooks/useProfile';
import { useLogs, useAddLog, useUpdateLog, useDeleteLog, useLogPeriodStart } from '../hooks/useLogs';
import { formatDate } from '../utils/formatters';
import { useTranslation } from '../i18n/useTranslation';
import type { LogEntry, SymptomLogData, NoteLogData, PeriodLogData, FlowLevel } from '../types';

type TFn = (key: string, params?: Record<string, string | number>) => string;

const SYMPTOMS = ['Cramps', 'Headache', 'Bloating', 'Fatigue', 'Tender breasts', 'Acne', 'Nausea', 'Ovulation pain', 'Backache'];
const MOODS = ['Happy', 'Calm', 'Irritable', 'Anxious', 'Sad', 'Tired'];
const FLOW_LEVELS: FlowLevel[] = ['light', 'medium', 'heavy'];

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const EMPTY_LOGS: LogEntry[] = [];

const TYPE_ICON: Record<string, IconName> = { period: 'droplet', symptom: 'clipboard', note: 'note' };

function summarize(entry: LogEntry, t: TFn): string {
  if (entry.type === 'period') {
    const d = entry.data;
    const base =
      d.boundary === 'start'
        ? t('log.summary.periodStarted')
        : d.boundary === 'end'
        ? t('log.summary.periodEnded')
        : t('log.summary.periodDay');
    return d.flow ? t('log.summary.withFlow', { base, flow: d.flow }) : base;
  }
  if (entry.type === 'symptom') {
    const d = entry.data;
    const s = (d.symptoms ?? []).join(', ') || t('log.summary.symptoms');
    return d.mood ? `${s} · ${d.mood}` : s;
  }
  return entry.data.text || t('log.summary.note');
}

export default function LogScreen() {
  const { t } = useTranslation();
  const [month, setMonth] = useState(dayjs().startOf('month'));
  const [selectedDate, setSelectedDate] = useState(dayjs().format('YYYY-MM-DD'));
  const [modal, setModal] = useState<{ kind: 'symptom' | 'note' | 'period'; editing?: LogEntry; boundary?: 'start' | 'end' } | null>(null);
  const [symptomSel, setSymptomSel] = useState<string[]>([]);
  const [mood, setMood] = useState<string | null>(null);
  const [noteText, setNoteText] = useState('');
  const [flowSel, setFlowSel] = useState<FlowLevel | null>(null);

  const { data: profile } = useProfile();
  const logsQuery = useLogs();
  const logs = logsQuery.data ?? EMPTY_LOGS;

  const addLog = useAddLog();
  const updateLog = useUpdateLog();
  const deleteLog = useDeleteLog();
  const logPeriodStart = useLogPeriodStart();

  const cycleLength = profile?.avgCycleLength ?? 28;
  const lpd = profile?.lastPeriodDate ?? dayjs().format('YYYY-MM-DD');

  const logDates = useMemo(() => new Set(logs.map((l) => l.date.slice(0, 10))), [logs]);
  const selectedISO = dayjs(selectedDate).hour(12).minute(0).second(0).toISOString();
  const isToday = selectedDate === dayjs().format('YYYY-MM-DD');

  const openSymptom = (editing?: LogEntry) => {
    const d = editing && editing.type === 'symptom' ? editing.data : undefined;
    setSymptomSel(d?.symptoms ?? []);
    setMood(d?.mood ?? null);
    setModal({ kind: 'symptom', editing });
  };
  const openNote = (editing?: LogEntry) => {
    const d = editing && editing.type === 'note' ? editing.data : undefined;
    setNoteText(d?.text ?? '');
    setModal({ kind: 'note', editing });
  };
  const openPeriod = (boundary: 'start' | 'end', editing?: LogEntry) => {
    const d = editing && editing.type === 'period' ? editing.data : undefined;
    setFlowSel(d?.flow ?? null);
    setModal({ kind: 'period', editing, boundary: d?.boundary ?? boundary });
  };

  const toggleSymptom = (s: string) =>
    setSymptomSel((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  const saveModal = () => {
    if (!modal) return;
    if (modal.kind === 'symptom') {
      const data: SymptomLogData = { symptoms: symptomSel, ...(mood ? { mood } : {}) };
      if (modal.editing) {
        updateLog.mutate({ id: modal.editing.id, type: 'symptom', date: modal.editing.date, data });
      } else {
        addLog.mutate({ type: 'symptom', date: selectedISO, data });
      }
    } else if (modal.kind === 'period') {
      const boundary = modal.boundary ?? 'start';
      const data: PeriodLogData = { boundary, ...(flowSel ? { flow: flowSel } : {}) };
      if (modal.editing) {
        updateLog.mutate({ id: modal.editing.id, type: 'period', date: modal.editing.date, data });
      } else if (boundary === 'start') {
        logPeriodStart.mutate({ dateISO: selectedISO, flow: flowSel ?? undefined });
      } else {
        addLog.mutate({ type: 'period', date: selectedISO, data });
      }
    } else {
      const data: NoteLogData = { text: noteText.trim() };
      if (modal.editing) {
        updateLog.mutate({ id: modal.editing.id, type: 'note', date: modal.editing.date, data });
      } else {
        addLog.mutate({ type: 'note', date: selectedISO, data });
      }
    }
    setModal(null);
  };

  const confirmDelete = (entry: LogEntry) => {
    Alert.alert(t('log.deleteTitle'), t('log.deleteMessage'), [
      { text: t('common.cancel'), style: 'cancel' },
      { text: t('log.delete'), style: 'destructive', onPress: () => deleteLog.mutate(entry.id) },
    ]);
  };

  const onEntryPress = (entry: LogEntry) => {
    if (entry.type === 'symptom') openSymptom(entry);
    else if (entry.type === 'note') openNote(entry);
    else if (entry.type === 'period') openPeriod(entry.data.boundary ?? 'start', entry);
  };

  return (
    <Screen scroll>
      <Text variant="h1" style={styles.title}>{t('log.title')}</Text>

      <Card variant="elevated" style={styles.calendarCard}>
        <Calendar
          month={month}
          lastPeriodDate={lpd}
          cycleLength={cycleLength}
          logDates={logDates}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          onPrev={() => setMonth((m) => m.subtract(1, 'month'))}
          onNext={() => setMonth((m) => m.add(1, 'month'))}
        />
      </Card>

      <Text variant="captionBold" color={colors.textSecondary} style={styles.forLabel}>
        {isToday ? t('log.forToday') : t('log.forDate', { date: formatDate(selectedDate).toUpperCase() })}
      </Text>

      <View style={styles.actionsGrid}>
        <View style={styles.actionRow}>
          <View style={styles.actionHalf}>
            <Button title={t('log.periodStarted')} onPress={() => openPeriod('start')} variant="primary" size="sm" fullWidth />
          </View>
          <View style={styles.actionHalf}>
            <Button title={t('log.periodEnded')} onPress={() => openPeriod('end')} variant="outline" size="sm" fullWidth />
          </View>
        </View>
        <View style={styles.actionRow}>
          <View style={styles.actionHalf}>
            <Button title={t('log.addSymptoms')} onPress={() => openSymptom()} variant="outline" size="sm" fullWidth />
          </View>
          <View style={styles.actionHalf}>
            <Button title={t('log.addNote')} onPress={() => openNote()} variant="outline" size="sm" fullWidth />
          </View>
        </View>
      </View>

      <Text variant="h3" style={styles.historyTitle}>{t('log.history')}</Text>
      {logs.length === 0 ? (
        <Text variant="body" color={colors.textSecondary} center style={{ marginTop: rSpacing.lg }}>
          {t('log.empty')}
        </Text>
      ) : (
        logs.map((entry) => (
          <Card key={entry.id} variant="outlined" style={styles.entryRow} onPress={() => onEntryPress(entry)}>
            <View style={styles.entryIcon}>
              <Icon name={TYPE_ICON[entry.type]} size={22} color={colors.primary} />
            </View>
            <View style={styles.entryBody}>
              <Text variant="bodyBold">{summarize(entry, t)}</Text>
              <Text variant="caption" color={colors.textMuted}>{formatDate(entry.date)}</Text>
            </View>
            <TouchableOpacity onPress={() => confirmDelete(entry)} hitSlop={10}>
              <Icon name="trash" size={18} color={colors.textMuted} />
            </TouchableOpacity>
          </Card>
        ))
      )}

      <View style={{ height: rSpacing.lg }} />

      {/* Add / edit modal */}
      <Modal visible={!!modal} transparent animationType="slide" onRequestClose={() => setModal(null)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <Text variant="h3" style={styles.modalTitle}>
              {modal?.kind === 'symptom'
                ? t('log.modalSymptomsTitle')
                : modal?.kind === 'period'
                ? (modal.boundary === 'end' ? t('log.periodEnded') : t('log.periodStarted'))
                : t('log.modalNoteTitle')}
            </Text>

            {modal?.kind === 'symptom' ? (
              <ScrollView style={styles.modalScroll}>
                <Text variant="captionBold" color={colors.textSecondary} style={styles.modalSection}>{t('log.sectionSymptoms')}</Text>
                <View style={styles.chipWrap}>
                  {SYMPTOMS.map((s) => (
                    <Chip key={s} label={s} selected={symptomSel.includes(s)} onPress={() => toggleSymptom(s)} />
                  ))}
                </View>
                <Text variant="captionBold" color={colors.textSecondary} style={styles.modalSection}>{t('log.sectionMood')}</Text>
                <View style={styles.chipWrap}>
                  {MOODS.map((m) => (
                    <Chip key={m} label={m} selected={mood === m} onPress={() => setMood(mood === m ? null : m)} />
                  ))}
                </View>
              </ScrollView>
            ) : modal?.kind === 'period' ? (
              <View>
                <Text variant="captionBold" color={colors.textSecondary} style={styles.modalSection}>{t('log.sectionFlow')}</Text>
                <View style={styles.chipWrap}>
                  {FLOW_LEVELS.map((f) => (
                    <Chip key={f} label={capitalize(f)} selected={flowSel === f} onPress={() => setFlowSel(flowSel === f ? null : f)} />
                  ))}
                </View>
              </View>
            ) : (
              <TextInput
                style={styles.noteInput}
                value={noteText}
                onChangeText={setNoteText}
                placeholder={t('log.notePlaceholder')}
                placeholderTextColor={colors.textMuted}
                multiline
              />
            )}

            <View style={styles.modalFooter}>
              <Button title={t('common.cancel')} onPress={() => setModal(null)} variant="ghost" size="md" />
              <Button
                title={modal?.editing ? t('common.update') : t('common.save')}
                onPress={saveModal}
                variant="primary"
                size="md"
              />
            </View>
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: rSpacing.lg, marginBottom: rSpacing.md },
  calendarCard: { marginBottom: rSpacing.md },
  forLabel: { letterSpacing: 0.5, marginBottom: rSpacing.sm },
  actionsGrid: { gap: rSpacing.sm, marginBottom: rSpacing.lg },
  actionRow: { flexDirection: 'row', gap: rSpacing.sm },
  actionHalf: { flex: 1 },
  historyTitle: { marginBottom: rSpacing.sm },
  entryRow: { flexDirection: 'row', alignItems: 'center', marginBottom: rSpacing.sm },
  entryIcon: { marginRight: rSpacing.md },
  entryBody: { flex: 1 },
  modalOverlay: { flex: 1, backgroundColor: colors.overlay, justifyContent: 'flex-end' },
  modalSheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: rBorderRadius.lg,
    borderTopRightRadius: rBorderRadius.lg,
    padding: rSpacing.lg,
    maxHeight: '80%',
  },
  modalHandle: { width: moderateScale(40), height: moderateScale(4), borderRadius: moderateScale(2), backgroundColor: colors.border, alignSelf: 'center', marginBottom: rSpacing.md },
  modalTitle: { marginBottom: rSpacing.md },
  modalScroll: { maxHeight: moderateScale(340) },
  modalSection: { letterSpacing: 0.5, marginTop: rSpacing.sm, marginBottom: rSpacing.sm },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: rSpacing.sm },
  noteInput: {
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: rBorderRadius.md,
    padding: rSpacing.md,
    minHeight: moderateScale(120),
    textAlignVertical: 'top',
    fontSize: moderateScale(16),
    color: colors.text,
    backgroundColor: colors.surface,
  },
  modalFooter: { flexDirection: 'row', justifyContent: 'flex-end', gap: rSpacing.md, marginTop: rSpacing.lg },
});
