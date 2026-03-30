// Study Manager - Stat Card (M3 Bento Style)
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius, spacing, shadows } from '../theme';

const StatCard = ({ icon, label, value, accent = false }) => {
  return (
    <View
      style={[
        styles.card,
        accent && styles.cardAccent,
        shadows.sm,
      ]}
    >
      <Text style={[styles.label, accent && styles.labelAccent]}>{label}</Text>
      <View style={styles.valueRow}>
        <Text style={[styles.value, accent && styles.valueAccent]}>{value}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    justifyContent: 'space-between',
    minHeight: 100,
  },
  cardAccent: {
    backgroundColor: colors.primary,
  },
  label: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.primary,
  },
  labelAccent: {
    color: colors.onPrimaryContainer + 'CC',
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  value: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.onSurface,
  },
  valueAccent: {
    color: colors.white,
  },
});

export default StatCard;
