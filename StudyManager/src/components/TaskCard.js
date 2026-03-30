// Study Manager - TaskCard (M3 Light Design)
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, categoryColors, priorityColors, borderRadius, spacing, shadows } from '../theme';

const categoryLabels = {
  escuela: 'ESCUELA',
  trabajo: 'TRABAJO',
  personal: 'PERSONAL',
};

const TaskCard = ({ task, onPress, onToggleComplete, onDelete }) => {
  const cat = categoryColors[task.category] || categoryColors.personal;
  const priorityColor = priorityColors[task.priority] || priorityColors.media;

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

  const isOverdue = () => {
    if (!task.due_date || task.is_completed) return false;
    return new Date(task.due_date).setHours(0,0,0,0) < new Date().setHours(0,0,0,0);
  };

  const getIcon = () => {
    switch (task.category) {
      case 'escuela': return 'school-outline';
      case 'trabajo': return 'briefcase-outline';
      case 'personal': return 'heart-outline';
      default: return 'document-outline';
    }
  };

  return (
    <TouchableOpacity
      style={[styles.card, shadows.sm]}
      onPress={() => onPress && onPress(task)}
      activeOpacity={0.7}
    >
      {/* Icon */}
      <View style={[styles.iconContainer, { backgroundColor: cat.bg }]}>
        <Ionicons name={getIcon()} size={22} color={cat.accent} />
      </View>

      <View style={styles.content}>
        {/* Title row */}
        <View style={styles.titleRow}>
          <Text
            style={[styles.title, task.is_completed && styles.titleCompleted]}
            numberOfLines={1}
          >
            {task.title}
          </Text>
          <View style={[styles.categoryBadge, { backgroundColor: cat.bg }]}>
            <Text style={[styles.categoryText, { color: cat.text }]}>
              {categoryLabels[task.category]}
            </Text>
          </View>
        </View>

        {/* Description */}
        {task.description ? (
          <Text style={styles.description} numberOfLines={1}>
            {task.description}
          </Text>
        ) : null}

        {/* Meta row */}
        <View style={styles.metaRow}>
          {task.due_date && (
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={12} color={colors.outline} />
              <Text style={[styles.metaText, isOverdue() && { color: colors.error }]}>
                {formatDate(task.due_date)}
              </Text>
            </View>
          )}
          <View style={styles.metaItem}>
            <Ionicons name="flag" size={12} color={priorityColor} />
            <Text style={[styles.metaText, { color: priorityColor }]}>
              {task.priority === 'alta' ? 'Alta' : task.priority === 'media' ? 'Media' : 'Baja'}
            </Text>
          </View>
        </View>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={[
            styles.checkbox,
            task.is_completed && styles.checkboxChecked,
          ]}
          onPress={() => onToggleComplete && onToggleComplete(task.id)}
        >
          {task.is_completed && (
            <Ionicons name="checkmark" size={14} color={colors.white} />
          )}
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: borderRadius['2xl'],
    padding: spacing.lg,
    marginBottom: spacing.md,
    gap: spacing.base,
    borderWidth: 1,
    borderColor: colors.outlineVariant + '10',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginBottom: 2,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.onSurface,
    flex: 1,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: colors.outline,
  },
  categoryBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  categoryText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  description: {
    fontSize: 13,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    gap: spacing.base,
    marginTop: 4,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 11,
    fontWeight: '500',
    color: colors.outline,
  },
  actions: {
    paddingLeft: spacing.sm,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
});

export default TaskCard;
