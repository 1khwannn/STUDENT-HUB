import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuth } from '../../contexts/AuthContext';
import { useStudents } from '../../contexts/StudentsContext';
import { ROLE_LABELS } from '../../data/demoData';
import { COLORS, SHADOW } from '../../theme/tokens';

function StatCard({ label, value, note, symbol, tone = 'blue' }) {
  const color = tone === 'green' ? COLORS.green : tone === 'orange' ? COLORS.orange : COLORS.primary;
  const soft = tone === 'green' ? COLORS.greenSoft : tone === 'orange' ? COLORS.orangeSoft : COLORS.blueSoft;
  return (
    <View style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: soft }]}><Text style={[styles.statSymbol, { color }]}>{symbol}</Text></View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statNote}>{note}</Text>
    </View>
  );
}

export default function DashboardScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { students, loading } = useStudents();
  const classes = [...new Set(students.map((item) => item.className))];
  const myStudent = students.find((item) => item.id === user?.studentId);
  const isAdmin = user?.role === 'admin';
  const isStudent = user?.role === 'student';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topbar}>
          <View>
            <Text style={styles.brand}>STUDENTHUB</Text>
            <Text style={styles.topSub}>School Administration System</Text>
          </View>
          <TouchableOpacity style={styles.avatar} onPress={() => router.push('/(tabs)/profile')}>
            <Text style={styles.avatarText}>{(user?.fullName || 'U').slice(0, 1).toUpperCase()}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.hero}>
          <View style={styles.heroTopLine}><Text style={styles.heroBadge}>{ROLE_LABELS[user?.role] || 'Pengguna'}</Text><Text style={styles.heroSpark}>✦</Text></View>
          <Text style={styles.heroGreeting}>Selamat datang,</Text>
          <Text style={styles.heroName}>{user?.fullName || 'Pengguna'}!</Text>
          <Text style={styles.heroDescription}>{isStudent ? 'Pantau informasi akademik dan data profil Anda dari satu tempat.' : 'Kelola informasi sekolah dengan lebih teratur, cepat, dan praktis.'}</Text>
          {!isStudent && <TouchableOpacity style={styles.heroButton} onPress={() => router.push('/(tabs)/students')}><Text style={styles.heroButtonText}>Lihat data siswa  →</Text></TouchableOpacity>}
        </View>

        {isStudent ? (
          <>
            <Text style={styles.sectionTitle}>Informasi siswa</Text>
            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>NAMA LENGKAP</Text><Text style={styles.infoValue}>{myStudent?.name || user?.fullName}</Text>
              <View style={styles.infoDivider} />
              <View style={styles.infoGrid}><View style={styles.infoCell}><Text style={styles.infoLabel}>NIS</Text><Text style={styles.infoValueSmall}>{myStudent?.nis || '-'}</Text></View><View style={styles.infoCell}><Text style={styles.infoLabel}>KELAS</Text><Text style={styles.infoValueSmall}>{myStudent?.className || '-'}</Text></View></View>
              <View style={styles.infoDivider} />
              <Text style={styles.infoLabel}>ALAMAT</Text><Text style={styles.infoValueSmall}>{myStudent?.address || 'Belum tersedia'}</Text>
            </View>
            <View style={styles.notice}><Text style={styles.noticeTitle}>Informasi akademik</Text><Text style={styles.noticeText}>Data kehadiran dan pengumuman sekolah dapat dihubungkan pada pengembangan modul berikutnya.</Text></View>
          </>
        ) : (
          <>
            <View style={styles.sectionHeading}><Text style={styles.sectionTitle}>Ringkasan sekolah</Text><Text style={styles.sectionCaption}>Data tersimpan di perangkat ini</Text></View>
            <View style={styles.statsGrid}>
              <StatCard label="Total siswa" value={loading ? '—' : students.length} note="Data terdaftar" symbol="♙" />
              <StatCard label="Rombongan belajar" value={loading ? '—' : classes.length} note="Kelas terdata" symbol="▦" tone="green" />
              <StatCard label="Akses pengguna" value={isAdmin ? 'Admin' : 'Guru'} note="Role aktif" symbol="◉" tone="orange" />
            </View>

            <Text style={styles.sectionTitle}>Akses cepat</Text>
            <View style={styles.actionGrid}>
              {isAdmin && <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/student-form')}><View style={[styles.actionIcon, { backgroundColor: COLORS.blueSoft }]}><Text style={styles.actionGlyph}>＋</Text></View><Text style={styles.actionTitle}>Tambah siswa</Text><Text style={styles.actionDesc}>Daftarkan data siswa baru</Text></TouchableOpacity>}
              <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/(tabs)/students')}><View style={[styles.actionIcon, { backgroundColor: COLORS.greenSoft }]}><Text style={[styles.actionGlyph, { color: COLORS.green }]}>▤</Text></View><Text style={styles.actionTitle}>Data siswa</Text><Text style={styles.actionDesc}>Cari dan lihat data siswa</Text></TouchableOpacity>
              <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/(tabs)/profile')}><View style={[styles.actionIcon, { backgroundColor: COLORS.orangeSoft }]}><Text style={[styles.actionGlyph, { color: COLORS.orange }]}>◉</Text></View><Text style={styles.actionTitle}>Profil akun</Text><Text style={styles.actionDesc}>Lihat informasi akun</Text></TouchableOpacity>
            </View>

            <View style={styles.sectionHeading}><Text style={styles.sectionTitle}>Siswa terbaru</Text><TouchableOpacity onPress={() => router.push('/(tabs)/students')}><Text style={styles.seeAll}>Lihat semua →</Text></TouchableOpacity></View>
            <View style={styles.recentCard}>
              {students.slice(0, 4).map((student, index) => (
                <View key={student.id} style={[styles.recentRow, index > 0 && styles.recentBorder]}>
                  <View style={styles.smallAvatar}><Text style={styles.smallAvatarText}>{student.name.slice(0, 1).toUpperCase()}</Text></View>
                  <View style={{ flex: 1 }}><Text style={styles.recentName}>{student.name}</Text><Text style={styles.recentMeta}>{student.nis} · {student.className}</Text></View>
                  <Text style={styles.recentArrow}>›</Text>
                </View>
              ))}
              {!students.length && <Text style={styles.emptyText}>Belum ada data siswa.</Text>}
            </View>
          </>
        )}
        <Text style={styles.footer}>STUDENTHUB · School Management</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20, paddingBottom: 34, width: '100%', maxWidth: 1120, alignSelf: 'center' },
  topbar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 },
  brand: { color: COLORS.navy, fontSize: 17, fontWeight: '900', letterSpacing: 1.5 },
  topSub: { color: COLORS.muted, fontSize: 10, marginTop: 3 },
  avatar: { width: 42, height: 42, borderRadius: 14, backgroundColor: COLORS.blueSoft, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#D9E6FF' },
  avatarText: { color: COLORS.primaryDark, fontWeight: '900', fontSize: 16 },
  hero: { backgroundColor: COLORS.primary, borderRadius: 23, padding: 23, marginBottom: 27, overflow: 'hidden' },
  heroTopLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heroBadge: { color: '#E4EEFF', fontSize: 10, fontWeight: '800', letterSpacing: 1, backgroundColor: 'rgba(255,255,255,0.16)', paddingHorizontal: 11, paddingVertical: 7, borderRadius: 30 },
  heroSpark: { fontSize: 25, color: '#BBD4FF' },
  heroGreeting: { color: '#DCE8FF', fontSize: 13, marginTop: 22 },
  heroName: { color: '#FFFFFF', fontSize: 27, fontWeight: '900', marginTop: 3 },
  heroDescription: { color: '#E1EBFF', fontSize: 12, lineHeight: 19, marginTop: 9, maxWidth: 470 },
  heroButton: { alignSelf: 'flex-start', backgroundColor: '#FFFFFF', borderRadius: 10, paddingHorizontal: 15, paddingVertical: 10, marginTop: 17 },
  heroButtonText: { color: COLORS.primaryDark, fontWeight: '800', fontSize: 11 },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 13, marginTop: 2 },
  sectionTitle: { fontSize: 17, color: COLORS.navy, fontWeight: '900', marginBottom: 13 },
  sectionCaption: { color: COLORS.muted, fontSize: 10 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 26 },
  statCard: { flexGrow: 1, flexBasis: 145, backgroundColor: COLORS.surface, borderRadius: 17, padding: 15, borderWidth: 1, borderColor: COLORS.border, ...SHADOW },
  statIcon: { width: 35, height: 35, borderRadius: 11, alignItems: 'center', justifyContent: 'center', marginBottom: 13 },
  statSymbol: { fontSize: 19, fontWeight: '800' },
  statValue: { color: COLORS.navy, fontSize: 24, fontWeight: '900' },
  statLabel: { color: COLORS.text, fontSize: 11, fontWeight: '800', marginTop: 5 },
  statNote: { color: COLORS.muted, fontSize: 9, marginTop: 4 },
  actionGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 27 },
  actionCard: { flexGrow: 1, flexBasis: 145, backgroundColor: COLORS.surface, borderRadius: 17, padding: 16, borderWidth: 1, borderColor: COLORS.border },
  actionIcon: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 13 },
  actionGlyph: { color: COLORS.primary, fontSize: 23, fontWeight: '500' },
  actionTitle: { color: COLORS.navy, fontSize: 12, fontWeight: '900' },
  actionDesc: { color: COLORS.muted, fontSize: 10, lineHeight: 15, marginTop: 5 },
  seeAll: { color: COLORS.primary, fontSize: 11, fontWeight: '800' },
  recentCard: { backgroundColor: COLORS.surface, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border, paddingHorizontal: 15 },
  recentRow: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 13 },
  recentBorder: { borderTopWidth: 1, borderTopColor: '#EEF2F8' },
  smallAvatar: { width: 37, height: 37, borderRadius: 12, backgroundColor: COLORS.blueSoft, justifyContent: 'center', alignItems: 'center' },
  smallAvatarText: { color: COLORS.primary, fontWeight: '900' },
  recentName: { color: COLORS.text, fontSize: 12, fontWeight: '800' },
  recentMeta: { color: COLORS.muted, fontSize: 10, marginTop: 4 },
  recentArrow: { color: '#9EABBC', fontSize: 22 },
  emptyText: { color: COLORS.muted, padding: 18, textAlign: 'center' },
  infoCard: { backgroundColor: COLORS.surface, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: COLORS.border, ...SHADOW },
  infoLabel: { color: '#91A0B4', fontSize: 9, fontWeight: '900', letterSpacing: 1 },
  infoValue: { color: COLORS.navy, fontSize: 17, fontWeight: '900', marginTop: 7 },
  infoDivider: { height: 1, backgroundColor: COLORS.border, marginVertical: 17 },
  infoGrid: { flexDirection: 'row', gap: 20 },
  infoCell: { flex: 1 },
  infoValueSmall: { color: COLORS.text, fontSize: 12, fontWeight: '700', marginTop: 6 },
  notice: { backgroundColor: COLORS.blueSoft, padding: 17, borderRadius: 16, marginTop: 16 },
  noticeTitle: { color: COLORS.primaryDark, fontWeight: '900', fontSize: 12 },
  noticeText: { color: '#52709E', fontSize: 11, lineHeight: 17, marginTop: 6 },
  footer: { color: '#A2ADBD', textAlign: 'center', fontSize: 9, marginTop: 28 },
});
