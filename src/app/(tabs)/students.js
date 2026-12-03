import React, { useMemo, useState } from 'react';
import { Alert, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Redirect, useRouter } from 'expo-router';
import { useAuth } from '../../contexts/AuthContext';
import { useStudents } from '../../contexts/StudentsContext';
import { COLORS, SHADOW } from '../../theme/tokens';

function confirmDelete(student, onConfirm) {
  const message = `Hapus data ${student.name}? Tindakan ini tidak dapat dibatalkan.`;
  if (Platform.OS === 'web') {
    if (typeof globalThis.confirm === 'function' && globalThis.confirm(message)) onConfirm();
    return;
  }
  Alert.alert('Konfirmasi hapus', message, [
    { text: 'Batal', style: 'cancel' },
    { text: 'Hapus', style: 'destructive', onPress: onConfirm },
  ]);
}

export default function StudentsScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { students, loading, deleteStudent } = useStudents();
  const [query, setQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState('Semua');
  const isAdmin = user?.role === 'admin';

  const classes = useMemo(() => ['Semua', ...new Set(students.map((item) => item.className))], [students]);
  const filtered = useMemo(() => students.filter((student) => {
    const value = query.trim().toLowerCase();
    const matchesQuery = !value || [student.name, student.nis, student.className, student.address].some((field) => String(field || '').toLowerCase().includes(value));
    const matchesClass = selectedClass === 'Semua' || student.className === selectedClass;
    return matchesQuery && matchesClass;
  }), [students, query, selectedClass]);

  if (user?.role === 'student') return <Redirect href="/(tabs)" />;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.eyebrow}>DATA SEKOLAH</Text>
            <Text style={styles.title}>Data Siswa</Text>
            <Text style={styles.subtitle}>Kelola informasi siswa dalam satu tempat.</Text>
          </View>
          {isAdmin && <TouchableOpacity style={styles.addButton} onPress={() => router.push('/student-form')}><Text style={styles.addButtonText}>＋ Tambah</Text></TouchableOpacity>}
        </View>

        <View style={styles.searchBox}><Text style={styles.searchGlyph}>⌕</Text><TextInput value={query} onChangeText={setQuery} placeholder="Cari nama, NIS, kelas, alamat..." placeholderTextColor="#9AA8BA" style={styles.searchInput} /></View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          {classes.map((className) => <TouchableOpacity key={className} style={[styles.filter, selectedClass === className && styles.filterActive]} onPress={() => setSelectedClass(className)}><Text style={[styles.filterText, selectedClass === className && styles.filterTextActive]}>{className}</Text></TouchableOpacity>)}
        </ScrollView>

        <View style={styles.resultLine}><Text style={styles.resultText}>{loading ? 'Memuat data...' : `${filtered.length} siswa ditemukan`}</Text><Text style={styles.resultHint}>{isAdmin ? 'Akses administrator' : 'Mode lihat data'}</Text></View>

        {filtered.map((student) => (
          <View key={student.id} style={styles.studentCard}>
            <View style={styles.studentTop}>
              <View style={styles.studentAvatar}><Text style={styles.studentAvatarText}>{student.name.slice(0, 1).toUpperCase()}</Text></View>
              <View style={{ flex: 1 }}><Text style={styles.studentName}>{student.name}</Text><Text style={styles.studentNis}>NIS {student.nis}</Text></View>
              <View style={styles.classBadge}><Text style={styles.classBadgeText}>{student.className}</Text></View>
            </View>
            <View style={styles.studentDivider} />
            <View style={styles.detailRow}><Text style={styles.detailLabel}>⌖  Alamat</Text><Text style={styles.detailValue}>{student.address}</Text></View>
            {!!student.phone && <View style={styles.detailRow}><Text style={styles.detailLabel}>☎  Telepon</Text><Text style={styles.detailValue}>{student.phone}</Text></View>}
            {isAdmin && <View style={styles.cardActions}>
              <TouchableOpacity style={styles.editButton} onPress={() => router.push({ pathname: '/student-form', params: { id: student.id } })}><Text style={styles.editButtonText}>✎  Edit</Text></TouchableOpacity>
              <TouchableOpacity style={styles.deleteButton} onPress={() => confirmDelete(student, () => deleteStudent(student.id))}><Text style={styles.deleteButtonText}>Hapus</Text></TouchableOpacity>
            </View>}
          </View>
        ))}

        {!loading && filtered.length === 0 && <View style={styles.empty}><Text style={styles.emptyIcon}>⌕</Text><Text style={styles.emptyTitle}>Data tidak ditemukan</Text><Text style={styles.emptyText}>Coba ubah kata pencarian atau filter kelas.</Text></View>}
        <Text style={styles.footer}>Data disimpan secara lokal pada perangkat ini.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20, paddingBottom: 35, width: '100%', maxWidth: 1120, alignSelf: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 22 },
  eyebrow: { color: COLORS.primary, fontSize: 9, letterSpacing: 1.8, fontWeight: '900' },
  title: { color: COLORS.navy, fontSize: 28, fontWeight: '900', marginTop: 5 },
  subtitle: { color: COLORS.muted, fontSize: 11, marginTop: 5 },
  addButton: { backgroundColor: COLORS.primary, paddingHorizontal: 14, paddingVertical: 12, borderRadius: 12 },
  addButtonText: { color: '#FFFFFF', fontSize: 11, fontWeight: '900' },
  searchBox: { minHeight: 49, backgroundColor: '#FFFFFF', borderRadius: 13, borderWidth: 1, borderColor: COLORS.border, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, marginBottom: 13 },
  searchGlyph: { color: COLORS.primary, fontSize: 24, marginRight: 9 },
  searchInput: { flex: 1, color: COLORS.navy, fontSize: 12, paddingVertical: 11, outlineStyle: 'none' },
  filters: { gap: 8, paddingBottom: 15 },
  filter: { paddingHorizontal: 14, paddingVertical: 8, backgroundColor: '#FFFFFF', borderRadius: 30, borderWidth: 1, borderColor: COLORS.border },
  filterActive: { backgroundColor: COLORS.blueSoft, borderColor: '#C9DCFF' },
  filterText: { color: COLORS.muted, fontSize: 10, fontWeight: '800' },
  filterTextActive: { color: COLORS.primaryDark },
  resultLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  resultText: { color: COLORS.text, fontSize: 11, fontWeight: '900' },
  resultHint: { color: COLORS.muted, fontSize: 9 },
  studentCard: { backgroundColor: '#FFFFFF', borderRadius: 17, borderWidth: 1, borderColor: COLORS.border, padding: 16, marginBottom: 11, ...SHADOW },
  studentTop: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  studentAvatar: { width: 42, height: 42, borderRadius: 14, backgroundColor: COLORS.blueSoft, alignItems: 'center', justifyContent: 'center' },
  studentAvatarText: { color: COLORS.primary, fontSize: 17, fontWeight: '900' },
  studentName: { color: COLORS.navy, fontSize: 13, fontWeight: '900' },
  studentNis: { color: COLORS.muted, fontSize: 10, marginTop: 4 },
  classBadge: { backgroundColor: COLORS.greenSoft, paddingHorizontal: 9, paddingVertical: 6, borderRadius: 8 },
  classBadgeText: { color: COLORS.green, fontSize: 9, fontWeight: '900' },
  studentDivider: { height: 1, backgroundColor: '#EEF2F8', marginVertical: 13 },
  detailRow: { flexDirection: 'row', gap: 8, marginBottom: 7 },
  detailLabel: { color: COLORS.muted, fontSize: 10, width: 83 },
  detailValue: { color: COLORS.text, fontSize: 10, flex: 1, lineHeight: 15 },
  cardActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, marginTop: 7 },
  editButton: { backgroundColor: COLORS.blueSoft, paddingHorizontal: 13, paddingVertical: 8, borderRadius: 9 },
  editButtonText: { color: COLORS.primaryDark, fontSize: 10, fontWeight: '900' },
  deleteButton: { backgroundColor: COLORS.redSoft, paddingHorizontal: 13, paddingVertical: 8, borderRadius: 9 },
  deleteButtonText: { color: COLORS.red, fontSize: 10, fontWeight: '900' },
  empty: { alignItems: 'center', backgroundColor: '#FFFFFF', padding: 30, borderRadius: 17, borderWidth: 1, borderColor: COLORS.border },
  emptyIcon: { fontSize: 30, color: COLORS.primary },
  emptyTitle: { color: COLORS.navy, fontWeight: '900', marginTop: 8 },
  emptyText: { color: COLORS.muted, fontSize: 11, marginTop: 5, textAlign: 'center' },
  footer: { color: '#9BA8B8', fontSize: 9, textAlign: 'center', marginTop: 13 },
});
