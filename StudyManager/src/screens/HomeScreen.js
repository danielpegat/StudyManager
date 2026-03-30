// Study Manager - Home Screen (Digital Sanctuary Dashboard)
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows, categoryColors } from '../theme';
import StatCard from '../components/StatCard';
import FloatingButton from '../components/FloatingButton';
import {
  getAllTasks,
  getTaskStats,
  toggleTaskComplete,
  deleteTask,
  seedDemoData,
} from '../services/storageService';

const HomeScreen = ({ navigation }) => {
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0, todayTasks: 0, overdue: 0 });
  const [urgentTasks, setUrgentTasks] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async () => {
    await seedDemoData();
    const s = await getTaskStats();
    setStats(s);
    const all = await getAllTasks();
    const filtered = all
      .filter((t) => !t.is_completed)
      .sort((a, b) => {
        const pOrder = { alta: 0, media: 1, baja: 2 };
        if (pOrder[a.priority] !== pOrder[b.priority]) return pOrder[a.priority] - pOrder[b.priority];
        if (!a.due_date) return 1;
        if (!b.due_date) return -1;
        return new Date(a.due_date) - new Date(b.due_date);
      })
      .slice(0, 4);
    setUrgentTasks(filtered);
  }, []);

  useFocusEffect(useCallback(() => { loadData(); }, [loadData]));

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 19) return 'Buenas tardes';
    return 'Buenas noches';
  };

  const progressPercent = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    if (date.toDateString() === today.toDateString()) return 'Hoy';
    if (date.toDateString() === tomorrow.toDateString()) return 'Mañana';
    return date.toLocaleDateString('es-MX', { day: 'numeric', month: 'short' });
  };

  const getCatConfig = (cat) => categoryColors[cat] || categoryColors.personal;

  const getIcon = (cat) => {
    switch (cat) {
      case 'escuela': return 'school-outline';
      case 'trabajo': return 'briefcase-outline';
      case 'personal': return 'heart-outline';
      default: return 'document-outline';
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
        }
      >
        {/* Greeting */}
        <View style={styles.greetingSection}>
          <View style={styles.greetingLeft}>
            <Text style={styles.greeting}>{greeting()}, Daniel</Text>
            <Text style={styles.subtitle}>
              Tu santuario está listo. Tienes{' '}
              <Text style={styles.subtitleAccent}>{stats.pending} tareas</Text>
              {' '}pendientes.
            </Text>
          </View>
        </View>

        {/* Progress Card */}
        <View style={[styles.progressCard, shadows.md]}>
          <View style={styles.progressTop}>
            <View>
              <Text style={styles.progressLabel}>PROGRESO DIARIO</Text>
              <Text style={styles.progressValue}>{progressPercent}%</Text>
            </View>
            <Ionicons name="sparkles" size={28} color={colors.onPrimaryContainer + 'CC'} />
          </View>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
          </View>
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categorías</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Tareas')}>
              <Text style={styles.sectionLink}>Ver Todas</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesRow}>
            {[
              { key: 'escuela', label: 'Escuela', icon: 'school-outline', bg: colors.tertiaryFixed, color: colors.onTertiaryFixed },
              { key: 'personal', label: 'Personal', icon: 'heart-outline', bg: colors.secondaryFixed, color: colors.onSecondaryFixed },
              { key: 'trabajo', label: 'Trabajo', icon: 'briefcase-outline', bg: colors.primaryFixed, color: colors.onPrimaryFixed },
            ].map((cat) => (
              <TouchableOpacity key={cat.key} style={[styles.categoryChip, { backgroundColor: cat.bg }]} activeOpacity={0.8}>
                <Ionicons name={cat.icon} size={20} color={cat.color} />
                <Text style={[styles.categoryChipText, { color: cat.color }]}>{cat.label}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Stats Bento */}
        <View style={styles.statsRow}>
          <StatCard label="Racha de Estudio" value={stats.completed} />
          <StatCard label="Productividad" value={`${progressPercent}%`} accent />
        </View>

        {/* Urgent Tasks */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Enfoque Urgente</Text>
          </View>
          {urgentTasks.length === 0 ? (
            <View style={[styles.emptyCard, shadows.sm]}>
              <Ionicons name="checkmark-done-circle-outline" size={32} color={colors.primary} />
              <Text style={styles.emptyText}>¡Todo al día! 🎉</Text>
            </View>
          ) : (
            urgentTasks.map((task) => {
              const catCfg = getCatConfig(task.category);
              return (
                <TouchableOpacity
                  key={task.id}
                  style={[styles.urgentCard, shadows.sm]}
                  onPress={() => navigation.navigate('Tareas', { screen: 'TaskForm', params: { task } })}
                  activeOpacity={0.7}
                >
                  <View style={[styles.urgentIcon, { backgroundColor: task.priority === 'alta' ? colors.errorContainer : catCfg.bg }]}>
                    <Ionicons
                      name={task.priority === 'alta' ? 'alert' : getIcon(task.category)}
                      size={22}
                      color={task.priority === 'alta' ? colors.onErrorContainer : catCfg.accent}
                    />
                  </View>
                  <View style={styles.urgentContent}>
                    <Text style={styles.urgentTitle} numberOfLines={1}>{task.title}</Text>
                    <Text style={styles.urgentMeta}>
                      {formatDate(task.due_date)} • {task.category === 'escuela' ? 'Escuela' : task.category === 'trabajo' ? 'Trabajo' : 'Personal'}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color={colors.outline + '66'} />
                </TouchableOpacity>
              );
            })
          )}
        </View>

        {/* Motivational Banner */}
        <View style={[styles.banner, shadows.md]}>
          <Text style={styles.bannerLabel}>PENSAMIENTO DEL DÍA</Text>
          <Text style={styles.bannerQuote}>La constancia es tu herramienta más poderosa hoy.</Text>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      <FloatingButton onPress={() => navigation.navigate('Tareas', { screen: 'TaskForm', params: {} })} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.surface },
  greetingSection: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  greetingLeft: {},
  greeting: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.onSurface,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    color: colors.onSurfaceVariant + 'CC',
    marginTop: 6,
    lineHeight: 20,
  },
  subtitleAccent: {
    color: colors.primary,
    fontWeight: '700',
  },
  progressCard: {
    marginHorizontal: spacing.xl,
    marginTop: spacing.base,
    backgroundColor: colors.primaryContainer,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
  },
  progressTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  progressLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: colors.onPrimaryContainer + 'CC',
  },
  progressValue: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.onPrimaryContainer,
    marginTop: 4,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 4,
    marginTop: spacing.base,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: colors.white,
    borderRadius: 4,
  },
  section: {
    paddingHorizontal: spacing.xl,
    marginTop: spacing['2xl'],
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.base,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.onSurface,
  },
  sectionLink: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
  },
  categoriesRow: {
    flexDirection: 'row',
    gap: spacing.base,
    paddingBottom: spacing.xs,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.xl,
    gap: spacing.md,
  },
  categoryChipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.base,
    paddingHorizontal: spacing.xl,
    marginTop: spacing['2xl'],
    height: 120,
  },
  urgentCard: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
    marginBottom: spacing.md,
  },
  urgentIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  urgentContent: {
    flex: 1,
  },
  urgentTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.onSurface,
  },
  urgentMeta: {
    fontSize: 13,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  emptyCard: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: borderRadius.xl,
    padding: spacing['2xl'],
    alignItems: 'center',
    gap: spacing.md,
  },
  emptyText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.onSurface,
  },
  banner: {
    marginHorizontal: spacing.xl,
    marginTop: spacing['2xl'],
    backgroundColor: colors.primary,
    borderRadius: borderRadius['2xl'],
    padding: spacing.xl,
  },
  bannerLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: spacing.sm,
  },
  bannerQuote: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.white,
    lineHeight: 24,
    maxWidth: 240,
  },
});

export default HomeScreen;
