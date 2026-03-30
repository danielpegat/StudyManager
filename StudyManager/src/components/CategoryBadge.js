// Study Manager - Category Badge (M3 Chips)
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, categoryColors, borderRadius, spacing } from '../theme';

const categoryConfig = {
  todas: { label: 'Todas', icon: 'grid-outline', bg: colors.primary, textColor: colors.onPrimary },
  escuela: { label: 'Escuela', icon: 'school-outline', bg: colors.tertiaryFixed, textColor: colors.onTertiaryFixed },
  trabajo: { label: 'Trabajo', icon: 'briefcase-outline', bg: colors.primaryFixed, textColor: colors.onPrimaryFixed },
  personal: { label: 'Personal', icon: 'heart-outline', bg: colors.secondaryFixed, textColor: colors.onSecondaryFixed },
};

const CategoryBadge = ({ category, selected, onPress }) => {
  const config = categoryConfig[category] || categoryConfig.todas;
  const isSelected = selected === category;

  return (
    <TouchableOpacity
      style={[
        styles.chip,
        isSelected
          ? { backgroundColor: config.bg }
          : { backgroundColor: colors.surfaceContainerHigh },
      ]}
      onPress={() => onPress && onPress(category)}
      activeOpacity={0.7}
    >
      <Ionicons
        name={config.icon}
        size={16}
        color={isSelected ? config.textColor : colors.onSurfaceVariant}
      />
      <Text
        style={[
          styles.label,
          { color: isSelected ? config.textColor : colors.onSurfaceVariant },
        ]}
      >
        {config.label}
      </Text>
    </TouchableOpacity>
  );
};

export const CategoryFilter = ({ selected, onSelect }) => {
  return (
    <View style={styles.filterRow}>
      {Object.keys(categoryConfig).map((key) => (
        <CategoryBadge
          key={key}
          category={key}
          selected={selected}
          onPress={onSelect}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    gap: spacing.sm,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  filterRow: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
  },
});

export default CategoryBadge;
