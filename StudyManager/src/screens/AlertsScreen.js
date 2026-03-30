// Study Manager - Alerts / Notifications Screen (M3 Light)
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../theme';
import { getAllTasks } from '../services/storageService';

const AlertsScreen = () => {
  const [alerts, setAlerts] = useState([]);
  const [earlier, setEarlier] = useState([]);

  const loadAlerts = useCallback(async () => {
    const tasks = await getAllTasks();
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];

    // Generate alerts from tasks
    const newAlerts = [];
    const earlyAlerts = [];

    tasks.forEach((task) => {
      if (!task.due_date || task.is_completed) return;
      const dueDate = new Date(task.due_date);
      const diffHours = (dueDate - today) / (1000 * 60 * 60);

      if (diffHours > 0 && diffHours <= 24) {
        newAlerts.push({
          id: task.id + '-soon',
          icon: 'document-text',
          iconBg: colors.tertiaryFixed,
          iconColor: colors.onTertiaryFixed,
          title: `${task.title} - Próximamente`,
          message: `Esta tarea vence en ${Math.round(diffHours)} horas.`,
          time: 'Ahora',
        });
      } else if (diffHours <= 0 && diffHours > -48) {
        newAlerts.push({
          id: task.id + '-overdue',
          icon: 'alert-circle',
          iconBg: colors.errorContainer,
          iconColor: colors.onErrorContainer,
          title: `Vencida: ${task.title}`,
          message: 'Esta tarea ha pasado su fecha de entrega.',
          time: 'Hace ' + Math.abs(Math.round(diffHours)) + 'h',
        });
      } else if (diffHours > 24 && diffHours <= 72) {
        earlyAlerts.push({
          id: task.id + '-upcoming',
          icon: 'calendar',
          iconBg: colors.primaryFixed,
          iconColor: colors.onPrimaryFixed,
          title: `Recordatorio: ${task.title}`,
          message: `Vence el ${dueDate.toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })}.`,
          time: 'Hace 1 día',
        });
      }
    });

    // Add a default notification if empty
    if (newAlerts.length === 0) {
      newAlerts.push({
        id: 'welcome',
        icon: 'notifications',
        iconBg: colors.secondaryFixed,
        iconColor: colors.onSecondaryFixed,
        title: 'Bienvenido a Study Manager',
        message: 'Aquí verás tus recordatorios y alertas de tareas.',
        time: 'Ahora',
      });
    }

    setAlerts(newAlerts);
    setEarlier(earlyAlerts);
  }, []);

  useFocusEffect(useCallback(() => { loadAlerts(); }, [loadAlerts]));

  const renderItem = (item, dimmed = false) => (
    <View key={item.id} style={[styles.alertCard, dimmed && styles.alertDimmed]}>
      <View style={[styles.alertIcon, { backgroundColor: item.iconBg }]}>
        <Ionicons name={item.icon} size={22} color={item.iconColor} />
      </View>
      <View style={styles.alertContent}>
        <Text style={styles.alertTitle}>{item.title}</Text>
        <Text style={styles.alertMessage}>{item.message}</Text>
        <Text style={styles.alertTime}>{item.time}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Notificaciones</Text>
          <Text style={styles.subtitle}>Mantente al día con tu horario de estudio.</Text>
        </View>

        {/* New */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionLabel}>NUEVO</Text>
            <View style={styles.dot} />
          </View>
          {alerts.map((a) => renderItem(a))}
        </View>

        {/* Earlier */}
        {earlier.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionLabelGray}>ANTERIORES</Text>
            </View>
            {earlier.map((a) => renderItem(a, true))}
          </View>
        )}

        {/* Focus Mode Banner */}
        <View style={[styles.focusBanner, shadows.lg]}>
          <View style={styles.focusBannerContent}>
            <Text style={styles.focusBannerTitle}>Modo Enfoque: Activo</Text>
            <Text style={styles.focusBannerSub}>
              Las alertas no urgentes están silenciadas para mantener tu santuario limpio.
            </Text>
            <TouchableOpacity style={styles.focusBtn}>
              <Text style={styles.focusBtnText}>Configurar Enfoque</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.surface },
  header: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing['2xl'],
    paddingBottom: spacing.sm,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.onSurface,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 13,
    color: colors.onSurfaceVariant,
    marginTop: 4,
  },
  section: {
    paddingHorizontal: spacing.xl,
    marginTop: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.base,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    color: colors.primary,
  },
  sectionLabelGray: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    color: colors.onSurfaceVariant,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  alertCard: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: borderRadius.xl,
    padding: spacing.base,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.base,
    marginBottom: spacing.md,
  },
  alertDimmed: {
    backgroundColor: colors.surfaceContainerLow,
    opacity: 0.8,
  },
  alertIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.onSurface,
  },
  alertMessage: {
    fontSize: 13,
    color: colors.onSurfaceVariant,
    marginTop: 2,
    lineHeight: 18,
  },
  alertTime: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
    color: colors.outline,
    marginTop: spacing.sm,
    textTransform: 'uppercase',
  },
  focusBanner: {
    marginHorizontal: spacing.xl,
    marginTop: spacing['2xl'],
    backgroundColor: colors.primary,
    borderRadius: borderRadius['3xl'],
    padding: spacing.xl,
    overflow: 'hidden',
  },
  focusBannerContent: {
    position: 'relative',
    zIndex: 1,
  },
  focusBannerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.white,
    marginBottom: spacing.sm,
  },
  focusBannerSub: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    lineHeight: 18,
    maxWidth: '80%',
  },
  focusBtn: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.xl,
    alignSelf: 'flex-start',
    marginTop: spacing.xl,
  },
  focusBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
});

export default AlertsScreen;
