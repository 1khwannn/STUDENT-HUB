import React from 'react';
import { Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuth } from '../../contexts/AuthContext';
import { ROLE_LABELS } from '../../data/demoData';
import { COLORS, SHADOW } from '../../theme/tokens';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, signOut } = useAuth();

  const handleSignOut = () => {
    const leave = async () => {
      await signOut();
      router.replace('/login');
    };
    const message = 'Apakah Anda yakin ingin keluar dari akun?';
    if (Platform.OS === 'web') {
      if (typeof globalThis.confirm === 'function' && globalThis.confirm(message)) leave();
    } else {
      Alert.alert('Konfirmasi keluar', message, [
        { text: 'Batal', style: 'cancel' },
        { text: 'Keluar', style: 'destructive', onPress: leave },
      ]);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>AKUN PENGGUNA</Text>
        <Text style={styles.title}>Profil</Text>
        <View style={styles.profileCard}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{(user?.fullName || 'U').slice(0, 1).toUpperCase()}</Text></View>
          <Text style={styles.name}>{user?.fullName}</Text>
          <View style={styles.roleBadge}><Text style={styles.roleText}>{ROLE_LABELS[user?.role] || 'Pengguna'}</Text></View>
          <Text style={styles.profileNote}>Akun aktif pada aplikasi STUDENTHUB</Text>
        </View>
        <View style={styles.detailsCard}>
          <InfoRow label="Username" value={user?.username} />
          <InfoRow label="Email demo" value={user?.email || '-'} />
          <InfoRow label="ID Pengguna" value={user?.id} last />
        </View>
        <View style={styles.localNote}><Text style={styles.localTitle}>Penyimpanan lokal</Text><Text style={styles.localText}>Sesi akun dan data siswa disimpan pada perangkat/browser yang digunakan. Data tidak otomatis tersinkron ke perangkat lain.</Text></View>
        <TouchableOpacity style={styles.logout} onPress={handleSignOut}><Text style={styles.logoutText}>Keluar dari akun  →</Text></TouchableOpacity>
        <Text style={styles.footer}>STUDENTHUB · Version 1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoRow({ label, value, last }) {
  return <View style={[styles.infoRow, !last && styles.infoBorder]}><Text style={styles.infoLabel}>{label}</Text><Text style={styles.infoValue}>{value || '-'}</Text></View>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20, width: '100%', maxWidth: 760, alignSelf: 'center' },
  eyebrow: { color: COLORS.primary, fontSize: 9, letterSpacing: 1.8, fontWeight: '900' },
  title: { color: COLORS.navy, fontSize: 28, fontWeight: '900', marginTop: 5, marginBottom: 20 },
  profileCard: { backgroundColor: '#FFFFFF', borderRadius: 21, alignItems: 'center', padding: 25, borderWidth: 1, borderColor: COLORS.border, ...SHADOW },
  avatar: { width: 74, height: 74, borderRadius: 24, backgroundColor: COLORS.blueSoft, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  avatarText: { color: COLORS.primary, fontSize: 29, fontWeight: '900' },
  name: { color: COLORS.navy, fontSize: 19, fontWeight: '900', textAlign: 'center' },
  roleBadge: { backgroundColor: COLORS.greenSoft, borderRadius: 30, paddingHorizontal: 13, paddingVertical: 7, marginTop: 10 },
  roleText: { color: COLORS.green, fontSize: 10, fontWeight: '900' },
  profileNote: { color: COLORS.muted, fontSize: 10, marginTop: 12 },
  detailsCard: { backgroundColor: '#FFFFFF', borderRadius: 18, borderWidth: 1, borderColor: COLORS.border, paddingHorizontal: 17, marginTop: 16 },
  infoRow: { paddingVertical: 15 },
  infoBorder: { borderBottomWidth: 1, borderBottomColor: '#EEF2F8' },
  infoLabel: { color: COLORS.muted, fontSize: 9, fontWeight: '800', marginBottom: 5 },
  infoValue: { color: COLORS.navy, fontSize: 12, fontWeight: '800' },
  localNote: { backgroundColor: COLORS.blueSoft, borderRadius: 15, padding: 16, marginTop: 16 },
  localTitle: { color: COLORS.primaryDark, fontSize: 11, fontWeight: '900' },
  localText: { color: '#57729B', fontSize: 10, lineHeight: 16, marginTop: 5 },
  logout: { backgroundColor: COLORS.redSoft, borderRadius: 13, minHeight: 50, justifyContent: 'center', alignItems: 'center', marginTop: 22 },
  logoutText: { color: COLORS.red, fontSize: 12, fontWeight: '900' },
  footer: { color: '#9BA8B8', fontSize: 9, textAlign: 'center', marginTop: 25 },
});
