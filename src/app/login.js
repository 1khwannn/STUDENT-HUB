import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Redirect, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../contexts/AuthContext';
import { COLORS, SHADOW } from '../theme/tokens';

const DEMO_ACCOUNTS = [
  { role: 'Admin', username: 'admin', password: 'admin123' },
  { role: 'Guru', username: 'guru', password: 'guru123' },
  { role: 'Siswa', username: 'siswa', password: 'siswa123' },
];

export default function LoginScreen() {
  const router = useRouter();
  const { user, loading, signIn } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!loading && user) return <Redirect href="/(tabs)" />;

  const handleLogin = async () => {
    setError('');
    if (!username.trim() || !password) {
      setError('Username dan password wajib diisi.');
      return;
    }
    setSubmitting(true);
    try {
      const result = await signIn(username, password);
      if (!result.success) {
        setError(result.message);
        return;
      }
      router.replace('/(tabs)');
    } catch (err) {
      setError('Login belum berhasil. Periksa penyimpanan aplikasi lalu coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.wrapper}>
            <View style={styles.brandRow}>
              <View style={styles.logo}><Text style={styles.logoText}>S</Text></View>
              <View>
                <Text style={styles.brand}>STUDENTHUB</Text>
                <Text style={styles.brandSub}>SCHOOL ADMINISTRATION SYSTEM</Text>
              </View>
            </View>

            <View style={styles.intro}>
              <Text style={styles.eyebrow}>WELCOME BACK</Text>
              <Text style={styles.title}>Kelola sekolah,{ '\n' }lebih mudah.</Text>
              <Text style={styles.subtitle}>Masuk untuk mengakses ruang kerja dan informasi sekolah Anda.</Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Masuk ke akun</Text>
              <Text style={styles.cardSubtitle}>Gunakan akun demo untuk mencoba aplikasi.</Text>

              <Text style={styles.label}>Username</Text>
              <TextInput
                value={username}
                onChangeText={setUsername}
                placeholder="Masukkan username"
                placeholderTextColor="#9AA8BA"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
                style={styles.input}
              />

              <Text style={styles.label}>Password</Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Masukkan password"
                placeholderTextColor="#9AA8BA"
                secureTextEntry
                returnKeyType="done"
                onSubmitEditing={handleLogin}
                style={styles.input}
              />

              {!!error && <View style={styles.errorBox}><Text style={styles.errorText}>{error}</Text></View>}

              <TouchableOpacity style={[styles.submit, submitting && styles.submitDisabled]} onPress={handleLogin} disabled={submitting} activeOpacity={0.86}>
                {submitting ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.submitText}>Masuk ke Dashboard  →</Text>}
              </TouchableOpacity>

              <View style={styles.dividerRow}><View style={styles.divider} /><Text style={styles.dividerText}>AKUN DEMONSTRASI</Text><View style={styles.divider} /></View>
              {DEMO_ACCOUNTS.map((account) => (
                <TouchableOpacity key={account.role} style={styles.demoRow} onPress={() => { setUsername(account.username); setPassword(account.password); setError(''); }} activeOpacity={0.75}>
                  <View style={styles.demoRole}><Text style={styles.demoRoleText}>{account.role}</Text></View>
                  <Text style={styles.demoCredentials}>{account.username}  /  {account.password}</Text>
                  <Text style={styles.demoUse}>Pakai</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.footer}>STUDENTHUB © 2026 · Built for better school management</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: 22 },
  wrapper: { width: '100%', maxWidth: 520, alignSelf: 'center', paddingVertical: 22 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 13, marginBottom: 40 },
  logo: { width: 52, height: 52, borderRadius: 17, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  logoText: { color: '#FFFFFF', fontSize: 30, fontWeight: '900' },
  brand: { color: COLORS.navy, fontSize: 18, fontWeight: '900', letterSpacing: 1.7 },
  brandSub: { color: COLORS.muted, fontSize: 9, letterSpacing: 1.1, marginTop: 3, fontWeight: '700' },
  intro: { marginBottom: 25 },
  eyebrow: { color: COLORS.primary, fontWeight: '800', letterSpacing: 2, fontSize: 10, marginBottom: 10 },
  title: { color: COLORS.navy, fontWeight: '900', fontSize: 34, lineHeight: 40, letterSpacing: -0.7 },
  subtitle: { color: COLORS.muted, fontSize: 14, lineHeight: 22, marginTop: 11, maxWidth: 410 },
  card: { backgroundColor: COLORS.surface, borderRadius: 25, padding: 24, borderWidth: 1, borderColor: COLORS.border, ...SHADOW },
  cardTitle: { color: COLORS.navy, fontSize: 22, fontWeight: '800' },
  cardSubtitle: { color: COLORS.muted, fontSize: 13, marginTop: 6, marginBottom: 24 },
  label: { color: COLORS.text, fontSize: 12, fontWeight: '800', marginBottom: 8 },
  input: { height: 51, borderRadius: 13, borderWidth: 1, borderColor: COLORS.border, backgroundColor: '#FBFCFF', paddingHorizontal: 15, color: COLORS.navy, marginBottom: 17, fontSize: 14 },
  errorBox: { backgroundColor: COLORS.redSoft, borderRadius: 11, padding: 11, marginBottom: 14 },
  errorText: { color: COLORS.red, fontSize: 12, fontWeight: '600' },
  submit: { height: 53, borderRadius: 13, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center', marginTop: 2 },
  submitDisabled: { opacity: 0.7 },
  submitText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 22 },
  divider: { height: 1, backgroundColor: COLORS.border, flex: 1 },
  dividerText: { color: '#96A4B7', fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  demoRow: { minHeight: 39, flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 5 },
  demoRole: { width: 58, backgroundColor: COLORS.blueSoft, borderRadius: 7, paddingVertical: 6, alignItems: 'center' },
  demoRoleText: { color: COLORS.primaryDark, fontWeight: '800', fontSize: 10 },
  demoCredentials: { flex: 1, color: COLORS.text, fontSize: 12, fontWeight: '600' },
  demoUse: { color: COLORS.primary, fontSize: 11, fontWeight: '800' },
  footer: { color: '#9AA8BA', textAlign: 'center', fontSize: 10, marginTop: 23 },
});
