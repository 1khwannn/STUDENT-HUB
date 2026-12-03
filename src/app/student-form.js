import React, { useEffect, useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { useAuth } from '../contexts/AuthContext';
import { useStudents } from '../contexts/StudentsContext';
import { COLORS, SHADOW } from '../theme/tokens';

const EMPTY_FORM = { nis: '', name: '', className: '', address: '', phone: '' };

export default function StudentFormScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { user } = useAuth();
  const { students, loading, addStudent, updateStudent } = useStudents();
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const editing = Boolean(id);
  const existing = students.find((student) => student.id === id);

  useEffect(() => {
    if (existing) setForm({ nis: existing.nis || '', name: existing.name || '', className: existing.className || '', address: existing.address || '', phone: existing.phone || '' });
  }, [id, students.length]);

  if (user?.role !== 'admin') return <Redirect href="/(tabs)/students" />;

  const change = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const handleSave = async () => {
    setError('');
    const clean = Object.fromEntries(Object.entries(form).map(([key, value]) => [key, value.trim()]));
    if (!clean.nis || !clean.name || !clean.className || !clean.address) {
      setError('NIS, nama, kelas, dan alamat wajib diisi.');
      return;
    }
    if (!/^\d{4,20}$/.test(clean.nis)) {
      setError('NIS harus berupa 4–20 digit angka.');
      return;
    }
    if (clean.name.length < 2 || clean.address.length < 5) {
      setError('Nama minimal 2 karakter dan alamat minimal 5 karakter.');
      return;
    }
    const duplicate = students.some((student) => student.nis === clean.nis && student.id !== id);
    if (duplicate) {
      setError('NIS tersebut sudah digunakan oleh siswa lain.');
      return;
    }
    setSaving(true);
    try {
      if (editing) await updateStudent(id, clean);
      else await addStudent(clean);
      router.replace('/(tabs)/students');
    } catch (err) {
      setError('Data belum berhasil disimpan. Coba kembali.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <View style={styles.loading}><ActivityIndicator color={COLORS.primary} size="large" /></View>;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()} style={styles.back}><Text style={styles.backText}>‹</Text></TouchableOpacity>
            <View style={{ flex: 1 }}><Text style={styles.eyebrow}>MANAJEMEN SISWA</Text><Text style={styles.title}>{editing ? 'Edit Data Siswa' : 'Tambah Siswa'}</Text></View>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Informasi siswa</Text>
            <Text style={styles.cardSubtitle}>Lengkapi data sesuai identitas siswa.</Text>
            <Field label="NIS *" value={form.nis} onChangeText={(value) => change('nis', value)} placeholder="Contoh: 2026010" keyboardType="number-pad" />
            <Field label="Nama lengkap *" value={form.name} onChangeText={(value) => change('name', value)} placeholder="Masukkan nama lengkap" />
            <Field label="Kelas *" value={form.className} onChangeText={(value) => change('className', value)} placeholder="Contoh: XI RPL 1" />
            <Field label="Alamat *" value={form.address} onChangeText={(value) => change('address', value)} placeholder="Masukkan alamat lengkap" multiline />
            <Field label="Nomor telepon (opsional)" value={form.phone} onChangeText={(value) => change('phone', value)} placeholder="Contoh: 08xxxxxxxxxx" keyboardType="phone-pad" />
            {!!error && <View style={styles.errorBox}><Text style={styles.errorText}>{error}</Text></View>}
            <TouchableOpacity style={[styles.saveButton, saving && { opacity: 0.65 }]} onPress={handleSave} disabled={saving}>
              {saving ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.saveText}>{editing ? 'Simpan Perubahan' : 'Simpan Data Siswa'}</Text>}
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelButton} onPress={() => router.back()}><Text style={styles.cancelText}>Batal</Text></TouchableOpacity>
          </View>
          <Text style={styles.hint}>* Kolom wajib diisi. NIS harus unik dan terdiri dari angka.</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Field({ label, multiline, style, ...props }) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.label}>{label}</Text>
      <TextInput {...props} multiline={multiline} textAlignVertical={multiline ? 'top' : 'center'} placeholderTextColor="#9AA8BA" style={[styles.input, multiline && styles.multiline, style]} />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safe: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20, paddingBottom: 35, width: '100%', maxWidth: 720, alignSelf: 'center' },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', gap: 13, marginBottom: 22 },
  back: { width: 42, height: 42, backgroundColor: '#FFFFFF', borderColor: COLORS.border, borderWidth: 1, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  backText: { color: COLORS.navy, fontSize: 28, lineHeight: 30 },
  eyebrow: { color: COLORS.primary, fontSize: 9, letterSpacing: 1.7, fontWeight: '900' },
  title: { color: COLORS.navy, fontSize: 24, fontWeight: '900', marginTop: 4 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 21, padding: 22, borderWidth: 1, borderColor: COLORS.border, ...SHADOW },
  cardTitle: { color: COLORS.navy, fontSize: 17, fontWeight: '900' },
  cardSubtitle: { color: COLORS.muted, fontSize: 11, marginTop: 5, marginBottom: 22 },
  fieldGroup: { marginBottom: 16 },
  label: { color: COLORS.text, fontSize: 11, fontWeight: '800', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingHorizontal: 13, minHeight: 48, color: COLORS.navy, backgroundColor: '#FBFCFF', fontSize: 12 },
  multiline: { minHeight: 86, paddingTop: 12 },
  errorBox: { backgroundColor: COLORS.redSoft, borderRadius: 10, padding: 11, marginBottom: 13 },
  errorText: { color: COLORS.red, fontSize: 11, fontWeight: '700' },
  saveButton: { backgroundColor: COLORS.primary, borderRadius: 12, minHeight: 51, justifyContent: 'center', alignItems: 'center', marginTop: 4 },
  saveText: { color: '#FFFFFF', fontSize: 12, fontWeight: '900' },
  cancelButton: { alignItems: 'center', paddingVertical: 13, marginTop: 4 },
  cancelText: { color: COLORS.muted, fontSize: 11, fontWeight: '800' },
  hint: { color: '#95A3B5', textAlign: 'center', fontSize: 9, marginTop: 16 },
});
