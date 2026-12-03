import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from '../contexts/AuthContext';
import { StudentsProvider } from '../contexts/StudentsContext';
import { COLORS } from '../theme/tokens';

export default function RootLayout() {
  return (
    <AuthProvider>
      <StudentsProvider>
        <StatusBar style="dark" backgroundColor={COLORS.background} />
        <Stack screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: COLORS.background },
          animation: 'fade',
        }} />
      </StudentsProvider>
    </AuthProvider>
  );
}
