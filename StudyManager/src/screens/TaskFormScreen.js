// Study Manager - Task Form Screen (M3 Light - Add/Edit Task)
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Platform,
  StatusBar,
  KeyboardAvoidingView,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows, categoryColors, priorityColors } from '../theme';
import { createTask, updateTask } from '../services/storageService';

const categories = [
  { key: 'escuela', label: 'Escuela', icon: 'school-outline', bg: colors.secondaryFixed, color: colors.onSecondaryFixed },
  { key: 'trabajo', label: 'Trabajo', icon: 'briefcase-outline', bg: colors.surfaceContainerHigh, color: colors.onSurfaceVariant, activeBg: colors.tertiaryFixed, activeColor: colors.onTertiaryFixed },
  { key: 'personal', label: 'Personal', icon: 'heart-outline', bg: colors.surfaceContainerHigh, color: colors.onSurfaceVariant, activeBg: colors.primaryFixed, activeColor: colors.onPrimaryFixed },
];

const priorities = [
  { key: 'alta', label: 'Alta', color: colors.error },
  { key: 'media', label: 'Media', color: '#F59E0B' },
  { key: 'baja', label: 'Baja', color: colors.tertiary },
];

const TaskFormScreen = ({ route, navigation }) => {
  const editTask = route.params?.task;
  const isEditing = !!editTask;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('escuela');
  const [priority, setPriority] = useState('media');
  const [dueDate, setDueDate] = useState('');
  const [dueTime, setDueTime] = useState('');
  const [reminder, setReminder] = useState(true);

  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title || '');
      setDescription(editTask.description || '');
      setCategory(editTask.category || 'escuela');
      setPriority(editTask.priority || 'media');
      if (editTask.due_date) {
        const d = new Date(editTask.due_date);
        setDueDate(d.toISOString().split('T')[0]);
        setDueTime(d.toTimeString().slice(0, 5));
      }
    }
  }, [editTask]);

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'El título es obligatorio');
      return;
    }
    let due_date = null;
    if (dueDate) {
      const time = dueTime || '23:59';
      due_date = new Date(`${dueDate}T${time}:00`).toISOString();
    }
    const taskData = { title: title.trim(), description: description.trim(), category, priority, due_date };
    const result = isEditing ? await updateTask(editTask.id, taskData) : await createTask(taskData);
    if (result) navigation.goBack();
    else Alert.alert('Error', 'No se pudo guardar la tarea');
  };

  const setQuickDate = (days) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    setDueDate(d.toISOString().split('T')[0]);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>{isEditing ? 'Editar Tarea' : 'Nueva Tarea'}</Text>
          <Text style={styles.headerSub}>Diseña tu sesión de enfoque</Text>
        </View>
        <TouchableOpacity
          style={styles.closeBtn}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="close" size={22} color={colors.onSurfaceVariant} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.form} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: spacing['4xl'] }}>
        {/* Title */}
        <Text style={styles.label}>TÍTULO DE LA TAREA</Text>
        <View style={styles.inputUnderline}>
          <TextInput
            style={styles.titleInput}
            value={title}
            onChangeText={setTitle}
            placeholder="¿Qué necesitas hacer?"
            placeholderTextColor={colors.outlineVariant}
            maxLength={100}
          />
        </View>

        {/* Notes */}
        <Text style={styles.labelGray}>NOTAS</Text>
        <View style={styles.textAreaContainer}>
          <TextInput
            style={styles.textArea}
            value={description}
            onChangeText={setDescription}
            placeholder="Agrega una descripción (opcional)"
            placeholderTextColor={colors.outlineVariant}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </View>

        {/* Category */}
        <Text style={styles.labelGray}>CATEGORÍA</Text>
        <View style={styles.chipRow}>
          {categories.map((cat) => {
            const isActive = category === cat.key;
            return (
              <TouchableOpacity
                key={cat.key}
                style={[
                  styles.chip,
                  {
                    backgroundColor: isActive
                      ? (cat.activeBg || cat.bg)
                      : cat.bg,
                  },
                ]}
                onPress={() => setCategory(cat.key)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={cat.icon}
                  size={16}
                  color={isActive ? (cat.activeColor || cat.color) : cat.color}
                />
                <Text style={[styles.chipText, { color: isActive ? (cat.activeColor || cat.color) : cat.color }]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Priority */}
        <Text style={styles.labelGray}>PRIORIDAD</Text>
        <View style={styles.chipRow}>
          {priorities.map((p) => {
            const isActive = priority === p.key;
            return (
              <TouchableOpacity
                key={p.key}
                style={[
                  styles.priorityChip,
                  isActive && { backgroundColor: p.color + '20', borderColor: p.color },
                ]}
                onPress={() => setPriority(p.key)}
              >
                <Ionicons name="flag" size={14} color={isActive ? p.color : colors.outline} />
                <Text style={[styles.chipText, { color: isActive ? p.color : colors.onSurfaceVariant }]}>
                  {p.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Date & Time */}
        <Text style={styles.labelGray}>¿CUÁNDO?</Text>
        <View style={styles.dateTimeRow}>
          <TouchableOpacity
            style={[styles.dateBox, shadows.sm]}
            onPress={() => setQuickDate(0)}
          >
            <Ionicons name="calendar-outline" size={20} color={colors.primary} />
            <Text style={styles.dateBoxText}>{dueDate || 'Hoy'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.dateBox, shadows.sm]}>
            <Ionicons name="time-outline" size={20} color={colors.primary} />
            <Text style={styles.dateBoxText}>{dueTime || '14:00'}</Text>
          </TouchableOpacity>
        </View>

        {/* Quick dates */}
        <View style={styles.quickRow}>
          <TouchableOpacity style={styles.quickChip} onPress={() => setQuickDate(0)}>
            <Text style={styles.quickChipText}>Hoy</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickChip} onPress={() => setQuickDate(1)}>
            <Text style={styles.quickChipText}>Mañana</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickChip} onPress={() => setQuickDate(7)}>
            <Text style={styles.quickChipText}>En 1 semana</Text>
          </TouchableOpacity>
          {dueDate ? (
            <TouchableOpacity
              style={[styles.quickChip, { backgroundColor: colors.errorContainer }]}
              onPress={() => { setDueDate(''); setDueTime(''); }}
            >
              <Ionicons name="close" size={14} color={colors.error} />
            </TouchableOpacity>
          ) : null}
        </View>

        <TextInput
          style={styles.dateInput}
          value={dueDate}
          onChangeText={setDueDate}
          placeholder="YYYY-MM-DD"
          placeholderTextColor={colors.outlineVariant}
          maxLength={10}
        />
        <TextInput
          style={[styles.dateInput, { marginTop: spacing.sm }]}
          value={dueTime}
          onChangeText={setDueTime}
          placeholder="HH:MM (ej: 14:30)"
          placeholderTextColor={colors.outlineVariant}
          maxLength={5}
        />

        {/* Reminder toggle */}
        <View style={[styles.reminderCard, shadows.sm]}>
          <View style={styles.reminderLeft}>
            <View style={styles.reminderIcon}>
              <Ionicons name="notifications" size={20} color={colors.primary} />
            </View>
            <View>
              <Text style={styles.reminderTitle}>Recordatorio</Text>
              <Text style={styles.reminderSub}>Enviar aviso 15m antes</Text>
            </View>
          </View>
          <Switch
            value={reminder}
            onValueChange={setReminder}
            trackColor={{ false: colors.surfaceContainerHighest, true: colors.primary }}
            thumbColor={colors.white}
          />
        </View>

        {/* Footer buttons */}
        <View style={styles.footerButtons}>
          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.cancelBtnText}>Cancelar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.saveBtn, shadows.md]}
            onPress={handleSave}
          >
            <Text style={styles.saveBtnText}>{isEditing ? 'Guardar' : 'Crear Tarea'}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.surface },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing['2xl'],
    paddingBottom: spacing.base,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.onSurface,
    letterSpacing: -0.5,
  },
  headerSub: {
    fontSize: 13,
    color: colors.onSurfaceVariant,
    marginTop: 4,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  form: { flex: 1, paddingHorizontal: spacing.xl },
  label: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: colors.primary,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  labelGray: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: colors.onSurfaceVariant,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  inputUnderline: {
    backgroundColor: colors.surfaceContainerHighest + '80',
    borderTopLeftRadius: borderRadius.md,
    borderTopRightRadius: borderRadius.md,
    borderBottomWidth: 2,
    borderBottomColor: colors.outlineVariant + '30',
  },
  titleInput: {
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.base,
    fontSize: 17,
    fontWeight: '600',
    color: colors.onSurface,
  },
  textAreaContainer: {
    backgroundColor: colors.surfaceContainerHighest + '30',
    borderRadius: borderRadius.lg,
    padding: spacing.base,
  },
  textArea: {
    fontSize: 14,
    color: colors.onSurfaceVariant,
    minHeight: 60,
  },
  chipRow: {
    flexDirection: 'row',
    gap: spacing.md,
    flexWrap: 'wrap',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    gap: spacing.sm,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  priorityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    gap: spacing.sm,
    backgroundColor: colors.surfaceContainerHigh,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  dateTimeRow: {
    flexDirection: 'row',
    gap: spacing.base,
  },
  dateBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surfaceContainerLow,
    padding: spacing.base,
    borderRadius: borderRadius.xl,
  },
  dateBoxText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.onSurface,
  },
  quickRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  quickChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: borderRadius.full,
  },
  quickChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.onSurfaceVariant,
  },
  dateInput: {
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    fontSize: 14,
    color: colors.onSurface,
    marginTop: spacing.md,
  },
  reminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: borderRadius['2xl'],
    padding: spacing.base,
    marginTop: spacing.xl,
  },
  reminderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
  },
  reminderIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primaryFixed,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reminderTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.onSurface,
  },
  reminderSub: {
    fontSize: 12,
    color: colors.onSurfaceVariant,
  },
  footerButtons: {
    flexDirection: 'row',
    gap: spacing.base,
    marginTop: spacing['2xl'],
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: spacing.base,
    borderRadius: borderRadius.xl,
    backgroundColor: colors.surfaceContainerHigh,
    alignItems: 'center',
  },
  cancelBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.onSurfaceVariant,
  },
  saveBtn: {
    flex: 1,
    paddingVertical: spacing.base,
    borderRadius: borderRadius.xl,
    backgroundColor: colors.primary,
    alignItems: 'center',
    shadowColor: 'rgba(0, 74, 198, 0.25)',
  },
  saveBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.white,
  },
});

export default TaskFormScreen;
