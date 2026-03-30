// Study Manager - Profile Screen (M3 Digital Sanctuary Style)
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  StatusBar,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../theme';
import { getUser, saveUser, getTaskStats } from '../services/storageService';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ProfileScreen = () => {
  const [user, setUser] = useState({ name: 'Daniel', email: 'daniel@sanctuary.io' });
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [stats, setStats] = useState({ total: 0, completed: 0 });
  const [pushNotifs, setPushNotifs] = useState(true);
  const [emailDigest, setEmailDigest] = useState(false);
  const [focusChimes, setFocusChimes] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    const u = await getUser();
    setUser(u);
    setNameInput(u.name);
    const s = await getTaskStats();
    setStats(s);
  };

  const handleSaveName = async () => {
    if (!nameInput.trim()) return;
    const updated = { ...user, name: nameInput.trim() };
    await saveUser(updated);
    setUser(updated);
    setEditingName(false);
  };

  const handleClearData = () => {
    Alert.alert('Borrar todos los datos', '¿Estás seguro? Se eliminarán todas las tareas y configuraciones.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Borrar',
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.clear();
          loadData();
          Alert.alert('Listo', 'Todos los datos han sido eliminados');
        },
      },
    ]);
  };

  const progressPercent = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  const SettingRow = ({ icon, label, sub, value, onToggle }) => (
    <View style={styles.settingRow}>
      <View style={styles.settingLeft}>
        <View style={[styles.settingIconBg, { backgroundColor: icon.bg }]}>
          <Ionicons name={icon.name} size={20} color={icon.color} />
        </View>
        <View>
          <Text style={styles.settingLabel}>{label}</Text>
          {sub && <Text style={styles.settingSub}>{sub}</Text>}
        </View>
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: colors.surfaceContainerHighest, true: colors.primary }}
        thumbColor={colors.white}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarRing}>
            <View style={styles.avatarInner}>
              <Text style={styles.avatarText}>
                {user.name.charAt(0).toUpperCase()}
              </Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => setEditingName(!editingName)}>
            <View style={styles.editAvatarBtn}>
              <Ionicons name="pencil" size={12} color={colors.white} />
            </View>
          </TouchableOpacity>

          {editingName ? (
            <View style={styles.editNameRow}>
              <TextInput
                style={styles.nameInput}
                value={nameInput}
                onChangeText={setNameInput}
                onSubmitEditing={handleSaveName}
                autoFocus
                maxLength={30}
              />
              <TouchableOpacity onPress={handleSaveName}>
                <Ionicons name="checkmark-circle" size={28} color={colors.primary} />
              </TouchableOpacity>
            </View>
          ) : (
            <>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userEmail}>{user.email || 'daniel@sanctuary.io'}</Text>
            </>
          )}
        </View>

        {/* Stats Bento */}
        <View style={styles.statsRow}>
          <View style={[styles.statCard, shadows.sm]}>
            <Text style={styles.statLabel}>RACHA DE ESTUDIO</Text>
            <View style={styles.statValueRow}>
              <Text style={styles.statValue}>{stats.completed}</Text>
              <Text style={styles.statUnit}>días</Text>
            </View>
          </View>
          <View style={[styles.statCard, styles.statCardAccent, shadows.md]}>
            <Text style={styles.statLabelAccent}>PRODUCTIVIDAD</Text>
            <View style={styles.statValueRow}>
              <Text style={styles.statValueAccent}>{progressPercent}</Text>
              <Text style={styles.statUnitAccent}>%</Text>
            </View>
          </View>
        </View>

        {/* Account */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cuenta</Text>
          <View style={[styles.settingsGroup, shadows.sm]}>
            <TouchableOpacity style={styles.settingNav} onPress={() => setEditingName(true)}>
              <View style={styles.settingNavLeft}>
                <Ionicons name="person-outline" size={20} color={colors.primary} />
                <Text style={styles.settingNavText}>Información Personal</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.outlineVariant} />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.settingNav, { borderBottomWidth: 0 }]}>
              <View style={styles.settingNavLeft}>
                <Ionicons name="lock-closed-outline" size={20} color={colors.primary} />
                <Text style={styles.settingNavText}>Seguridad</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.outlineVariant} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notificaciones</Text>
          <View style={[styles.settingsGroup, shadows.sm]}>
            <SettingRow
              icon={{ name: 'notifications', bg: colors.secondaryFixed, color: colors.onSecondaryFixed }}
              label="Push Notifications"
              sub="Recordatorios diarios y alertas"
              value={pushNotifs}
              onToggle={setPushNotifs}
            />
            <SettingRow
              icon={{ name: 'mail-outline', bg: colors.tertiaryFixed, color: colors.onTertiaryFixed }}
              label="Email Digest"
              sub="Rendimiento semanal de estudio"
              value={emailDigest}
              onToggle={setEmailDigest}
            />
            <SettingRow
              icon={{ name: 'volume-high-outline', bg: colors.primaryFixed, color: colors.onPrimaryFixed }}
              label="Sonidos de Enfoque"
              sub="Alertas de sonido para Pomodoro"
              value={focusChimes}
              onToggle={setFocusChimes}
            />
          </View>
        </View>

        {/* Appearance */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Apariencia</Text>
          <View style={[styles.darkModeCard, shadows.sm]}>
            <View style={styles.settingNavLeft}>
              <Ionicons name="moon-outline" size={20} color={colors.primary} />
              <Text style={styles.settingNavText}>Modo Oscuro</Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: colors.surfaceContainerHighest, true: colors.primary }}
              thumbColor={colors.white}
            />
          </View>
        </View>

        {/* Support & Logout */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.helpBtn}>
            <Ionicons name="help-circle-outline" size={20} color={colors.onSurfaceVariant} />
            <Text style={styles.helpBtnText}>Ayuda y Soporte</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.logoutBtn} onPress={handleClearData}>
            <Ionicons name="log-out-outline" size={20} color={colors.error} />
            <Text style={styles.logoutBtnText}>Borrar Datos</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerApp}>📚 Study Manager</Text>
          <Text style={styles.footerVersion}>Versión 1.0.0</Text>
          <Text style={styles.footerCredit}>Luis Daniel Peña Gaytán • UVM Lomas Verdes</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.surface },
  profileHeader: {
    alignItems: 'center',
    paddingTop: spacing['3xl'],
    paddingBottom: spacing.xl,
  },
  avatarRing: {
    width: 120,
    height: 120,
    borderRadius: 60,
    padding: 3,
    backgroundColor: colors.primary,
    marginBottom: spacing.base,
  },
  avatarInner: {
    width: '100%',
    height: '100%',
    borderRadius: 60,
    backgroundColor: colors.primaryFixed,
    borderWidth: 4,
    borderColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 42,
    fontWeight: '800',
    color: colors.primary,
  },
  editAvatarBtn: {
    position: 'absolute',
    bottom: 8,
    right: -28,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userName: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.onSurface,
    letterSpacing: -0.5,
    marginTop: spacing.sm,
  },
  userEmail: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  editNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  nameInput: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.onSurface,
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
    paddingVertical: 4,
    paddingHorizontal: spacing.sm,
    minWidth: 150,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.base,
    paddingHorizontal: spacing.xl,
    height: 120,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    justifyContent: 'space-between',
  },
  statCardAccent: {
    backgroundColor: colors.primary,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: colors.primary,
  },
  statLabelAccent: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: 'rgba(255,255,255,0.7)',
  },
  statValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  statValue: {
    fontSize: 36,
    fontWeight: '800',
    color: colors.onSurface,
  },
  statValueAccent: {
    fontSize: 36,
    fontWeight: '800',
    color: colors.white,
  },
  statUnit: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.onSurfaceVariant,
  },
  statUnitAccent: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.7)',
  },
  section: {
    paddingHorizontal: spacing.xl,
    marginTop: spacing['2xl'],
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.onSurface,
    marginBottom: spacing.base,
    paddingHorizontal: spacing.xs,
  },
  settingsGroup: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
  },
  settingNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.base,
    borderBottomWidth: 1,
    borderBottomColor: colors.surfaceContainer + '80',
  },
  settingNavLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
  },
  settingNavText: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.onSurface,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.base,
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.xs,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
    flex: 1,
  },
  settingIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.onSurface,
  },
  settingSub: {
    fontSize: 11,
    color: colors.onSurfaceVariant,
    marginTop: 1,
  },
  darkModeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: borderRadius.xl,
    padding: spacing.base,
  },
  helpBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.base,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: colors.outlineVariant + '30',
    marginBottom: spacing.md,
  },
  helpBtnText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.onSurfaceVariant,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.base,
    borderRadius: borderRadius.xl,
    backgroundColor: colors.errorContainer + '15',
  },
  logoutBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.error,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: spacing['3xl'],
    paddingBottom: spacing['5xl'],
  },
  footerApp: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.onSurface,
  },
  footerVersion: {
    fontSize: 11,
    color: colors.outline,
    marginTop: 4,
  },
  footerCredit: {
    fontSize: 12,
    color: colors.onSurfaceVariant,
    marginTop: spacing.sm,
    fontWeight: '500',
  },
});

export default ProfileScreen;
