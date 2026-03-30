// Study Manager - Calendar Screen (M3 Light)
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  StatusBar,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import { colors, spacing, borderRadius, shadows, categoryColors } from '../theme';
import TaskCard from '../components/TaskCard';
import EmptyState from '../components/EmptyState';
import FloatingButton from '../components/FloatingButton';
import { getAllTasks, toggleTaskComplete, deleteTask } from '../services/storageService';

LocaleConfig.locales['es'] = {
  monthNames: ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'],
  monthNamesShort: ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'],
  dayNames: ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'],
  dayNamesShort: ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'],
  today: 'Hoy',
};
LocaleConfig.defaultLocale = 'es';

const CalendarScreen = ({ navigation }) => {
  const [tasks, setTasks] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const loadTasks = useCallback(async () => {
    const all = await getAllTasks();
    setTasks(all);
  }, []);

  useFocusEffect(useCallback(() => { loadTasks(); }, [loadTasks]));

  const handleToggle = async (taskId) => {
    await toggleTaskComplete(taskId);
    await loadTasks();
  };

  const handleDelete = async (taskId) => {
    await deleteTask(taskId);
    await loadTasks();
  };

  const getMarkedDates = () => {
    const marked = {};
    tasks.forEach((task) => {
      if (!task.due_date) return;
      const dateKey = task.due_date.split('T')[0];
      const cat = categoryColors[task.category];
      const dotColor = cat ? cat.accent : colors.primary;
      if (!marked[dateKey]) marked[dateKey] = { dots: [], marked: true };
      const existing = marked[dateKey].dots.find((d) => d.color === dotColor);
      if (!existing) marked[dateKey].dots.push({ key: task.category, color: dotColor });
    });
    if (marked[selectedDate]) {
      marked[selectedDate] = { ...marked[selectedDate], selected: true, selectedColor: colors.primary };
    } else {
      marked[selectedDate] = { selected: true, selectedColor: colors.primary, dots: [] };
    }
    return marked;
  };

  const selectedTasks = tasks
    .filter((t) => t.due_date && t.due_date.startsWith(selectedDate))
    .sort((a, b) => {
      if (a.is_completed !== b.is_completed) return a.is_completed ? 1 : -1;
      return new Date(a.due_date) - new Date(b.due_date);
    });

  const formatSelectedDate = () => {
    const d = new Date(selectedDate + 'T12:00:00');
    return d.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />

      <View style={styles.header}>
        <Text style={styles.title}>Calendario</Text>
      </View>

      <View style={[styles.calendarContainer, shadows.sm]}>
        <Calendar
          current={selectedDate}
          onDayPress={(day) => setSelectedDate(day.dateString)}
          markedDates={getMarkedDates()}
          markingType="multi-dot"
          theme={{
            backgroundColor: colors.surfaceContainerLowest,
            calendarBackground: colors.surfaceContainerLowest,
            textSectionTitleColor: colors.outline,
            selectedDayBackgroundColor: colors.primary,
            selectedDayTextColor: colors.white,
            todayTextColor: colors.primary,
            todayBackgroundColor: colors.primaryFixed,
            dayTextColor: colors.onSurface,
            textDisabledColor: colors.outlineVariant + '50',
            monthTextColor: colors.onSurface,
            arrowColor: colors.primary,
            textMonthFontWeight: '700',
            textMonthFontSize: 18,
            textDayFontSize: 14,
            textDayFontWeight: '600',
            textDayHeaderFontSize: 10,
            textDayHeaderFontWeight: '700',
          }}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.dateLabel}>{formatSelectedDate()}</Text>
        <Text style={styles.taskCount}>{selectedTasks.length} tareas</Text>
      </View>

      <FlatList
        data={selectedTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onPress={() => navigation.navigate('Tareas', { screen: 'TaskForm', params: { task: item } })}
            onToggleComplete={handleToggle}
            onDelete={handleDelete}
          />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState icon="calendar-outline" title="Sin tareas" message="No hay tareas para esta fecha" />
        }
      />

      <FloatingButton onPress={() => navigation.navigate('Tareas', { screen: 'TaskForm', params: {} })} />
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
  calendarContainer: {
    marginHorizontal: spacing.base,
    borderRadius: borderRadius['2xl'],
    overflow: 'hidden',
    backgroundColor: colors.surfaceContainerLowest,
  },
  section: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.base,
  },
  dateLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.onSurface,
    textTransform: 'capitalize',
  },
  taskCount: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: colors.outline,
    textTransform: 'uppercase',
  },
  list: {
    paddingHorizontal: spacing.xl,
    paddingBottom: 120,
  },
});

export default CalendarScreen;
