// Study Manager - Task List Screen (M3 Light)
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  RefreshControl,
  StatusBar,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../theme';
import TaskCard from '../components/TaskCard';
import { CategoryFilter } from '../components/CategoryBadge';
import FloatingButton from '../components/FloatingButton';
import EmptyState from '../components/EmptyState';
import { getAllTasks, toggleTaskComplete, deleteTask } from '../services/storageService';

const TaskListScreen = ({ navigation }) => {
  const [tasks, setTasks] = useState([]);
  const [category, setCategory] = useState('todas');
  const [showCompleted, setShowCompleted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const loadTasks = useCallback(async () => {
    const all = await getAllTasks();
    setTasks(all);
  }, []);

  useFocusEffect(useCallback(() => { loadTasks(); }, [loadTasks]));

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTasks();
    setRefreshing(false);
  };

  const handleToggle = async (taskId) => {
    await toggleTaskComplete(taskId);
    await loadTasks();
  };

  const handleDelete = async (taskId) => {
    await deleteTask(taskId);
    await loadTasks();
  };

  const filteredTasks = tasks
    .filter((t) => {
      if (category !== 'todas' && t.category !== category) return false;
      if (!showCompleted && t.is_completed) return false;
      if (searchQuery && !t.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (a.is_completed !== b.is_completed) return a.is_completed ? 1 : -1;
      const pOrder = { alta: 0, media: 1, baja: 2 };
      if (pOrder[a.priority] !== pOrder[b.priority]) return pOrder[a.priority] - pOrder[b.priority];
      if (!a.due_date) return 1;
      if (!b.due_date) return -1;
      return new Date(a.due_date) - new Date(b.due_date);
    });

  // Group tasks by time
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  const todayTasks = filteredTasks.filter(t => t.due_date && t.due_date.startsWith(today));
  const tomorrowTasks = filteredTasks.filter(t => t.due_date && t.due_date.startsWith(tomorrowStr));
  const otherTasks = filteredTasks.filter(t => {
    if (!t.due_date) return true;
    return !t.due_date.startsWith(today) && !t.due_date.startsWith(tomorrowStr);
  });

  const pendingCount = tasks.filter((t) => !t.is_completed).length;

  const renderSection = (title, items, opacity = 1) => {
    if (items.length === 0) return null;
    return (
      <View style={styles.taskSection}>
        <View style={styles.taskSectionHeader}>
          <Text style={[styles.taskSectionTitle, { opacity }]}>{title}</Text>
          <Text style={styles.taskSectionCount}>{items.length} TAREAS</Text>
        </View>
        {items.map((item) => (
          <TaskCard
            key={item.id}
            task={item}
            onPress={() => navigation.navigate('TaskForm', { task: item })}
            onToggleComplete={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Mis Tareas</Text>
        <Text style={styles.headerCount}>{pendingCount} pendientes</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={[styles.searchBox, shadows.sm]}>
          <Ionicons name="search-outline" size={20} color={colors.outline} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Busca en tu santuario..."
            placeholderTextColor={colors.outlineVariant}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Category Filter */}
      <CategoryFilter selected={category} onSelect={setCategory} />

      {/* Show completed toggle */}
      <TouchableOpacity style={styles.toggleBtn} onPress={() => setShowCompleted(!showCompleted)}>
        <Ionicons name={showCompleted ? 'eye' : 'eye-off-outline'} size={14} color={colors.outline} />
        <Text style={styles.toggleText}>{showCompleted ? 'Ocultar completadas' : 'Mostrar completadas'}</Text>
      </TouchableOpacity>

      {/* Task List */}
      <FlatList
        data={[1]} // Dummy to render sections
        keyExtractor={() => 'sections'}
        renderItem={() => (
          <View>
            {renderSection('Hoy', todayTasks)}
            {renderSection('Mañana', tomorrowTasks, 0.6)}
            {renderSection('Próximas', otherTasks, 0.4)}
            {filteredTasks.length === 0 && (
              <EmptyState
                icon="add-circle-outline"
                title="Sin tareas"
                message="Presiona + para agregar tu primera tarea"
              />
            )}
          </View>
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
        }
      />

      <FloatingButton onPress={() => navigation.navigate('TaskForm', {})} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.surface },
  header: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing['2xl'],
    paddingBottom: spacing.xs,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.onSurface,
    letterSpacing: -0.5,
  },
  headerCount: {
    fontSize: 13,
    color: colors.onSurfaceVariant,
    marginTop: 4,
  },
  searchContainer: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: borderRadius.xl,
    paddingHorizontal: spacing.base,
    borderBottomWidth: 2,
    borderBottomColor: colors.outlineVariant + '30',
  },
  searchIcon: { marginRight: spacing.sm },
  searchInput: {
    flex: 1,
    paddingVertical: spacing.base,
    fontSize: 15,
    color: colors.onSurface,
  },
  toggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
  },
  toggleText: {
    fontSize: 12,
    color: colors.outline,
    fontWeight: '500',
  },
  list: {
    paddingHorizontal: spacing.xl,
    paddingBottom: 120,
  },
  taskSection: {
    marginBottom: spacing.xl,
  },
  taskSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: spacing.base,
  },
  taskSectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.onSurface,
    letterSpacing: -0.5,
  },
  taskSectionCount: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: colors.outline,
  },
});

export default TaskListScreen;
