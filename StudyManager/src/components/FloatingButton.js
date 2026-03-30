// Study Manager - FAB (M3 Style)
import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, shadows } from '../theme';

const FloatingButton = ({ onPress, icon = 'add', size = 56 }) => {
  return (
    <TouchableOpacity
      style={[styles.button, { width: size, height: size }, shadows.lg]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <Ionicons name={icon} size={28} color={colors.onPrimary} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    bottom: 90,
    right: 24,
    backgroundColor: colors.primary,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: 'rgba(0, 74, 198, 0.3)',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 1,
    shadowRadius: 32,
    elevation: 8,
  },
});

export default FloatingButton;
