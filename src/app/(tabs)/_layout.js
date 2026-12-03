import React from 'react';
import { Tabs, Redirect } from 'expo-router';
import { Text } from 'react-native';
import { useAuth } from '../../contexts/AuthContext';
import { COLORS } from '../../theme/tokens';

function TabGlyph({ children, focused }) {
  return <Text style={{ color: focused ? COLORS.primary : '#93A1B4', fontSize: 19, fontWeight: '800' }}>{children}</Text>;
}

export default function TabsLayout() {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Redirect href="/login" />;

  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: COLORS.primary,
      tabBarInactiveTintColor: '#93A1B4',
      tabBarLabelStyle: { fontSize: 10, fontWeight: '700', marginBottom: 5 },
      tabBarStyle: { height: 68, paddingTop: 8, borderTopColor: COLORS.border, backgroundColor: '#FFFFFF' },
    }}>
      <Tabs.Screen name="index" options={{ title: 'Beranda', tabBarIcon: ({ focused }) => <TabGlyph focused={focused}>⌂</TabGlyph> }} />
      {user.role !== 'student' && <Tabs.Screen name="students" options={{ title: 'Data Siswa', tabBarIcon: ({ focused }) => <TabGlyph focused={focused}>▤</TabGlyph> }} />}
      <Tabs.Screen name="profile" options={{ title: 'Profil', tabBarIcon: ({ focused }) => <TabGlyph focused={focused}>◉</TabGlyph> }} />
    </Tabs>
  );
}
