import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  RefreshControl,
  useColorScheme,
  Pressable,
  Alert,
  Linking,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { Card, CardTitle, CardSub } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { WellnessMeterCard } from '@/components/widgets/WellnessMeterCard';
import { UploadDocCard } from '@/components/widgets/UploadDocCard';
import { useUIStore } from '@/lib/store';
import { getThemeColors } from '@/lib/theme';
import { api, queryKeys } from '@/lib/api';
import { router } from 'expo-router';

export default function HomeScreen() {
  const { theme: themeMode, fontScale } = useUIStore();
  const systemColorScheme = useColorScheme();
  const mode = themeMode === 'dark' ? 'dark' : systemColorScheme === 'dark' ? 'dark' : 'light';
  const colors = getThemeColors(themeMode === 'high-contrast' ? 'high-contrast' : mode);
  const [refreshing, setRefreshing] = useState(false);

  const { data: appointments = [], refetch: refetchAppointments } = useQuery({
    queryKey: queryKeys.appointments(),
    queryFn: api.getAppointments,
  });

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchAppointments();
    setRefreshing(false);
  };

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'upload':
        router.push('/(tabs)/documents');
        break;
      case 'symptom':
        router.push('/(tabs)/health');
        break;
      case 'news':
        router.push('/(tabs)/news');
        break;
      default:
        break;
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.bg }]}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
      }
    >
      <Card>
        <CardTitle>You're doing great today 💙</CardTitle>
        <CardSub>Remember to hydrate and take short breaks.</CardSub>
        <View style={styles.quickActions}>
          <Button
            variant="secondary"
            size="sm"
            onPress={() => handleQuickAction('upload')}
            style={styles.quickActionButton}
            accessibilityLabel="Upload exam document"
            accessibilityHint="Navigates to documents screen to upload a file"
          >
            Upload Exam
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onPress={() => handleQuickAction('symptom')}
            style={styles.quickActionButton}
            accessibilityLabel="Log symptom"
            accessibilityHint="Navigates to health tracker to log symptoms"
          >
            Log Symptom
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onPress={() => handleQuickAction('news')}
            style={styles.quickActionButton}
            accessibilityLabel="Read positive news"
            accessibilityHint="Navigates to positive news feed"
          >
            Read News
          </Button>
        </View>
      </Card>

      <Card>
        <CardTitle>Upcoming Appointments</CardTitle>
        {appointments.length === 0 ? (
          <CardSub>No upcoming appointments scheduled.</CardSub>
        ) : (
          appointments.slice(0, 3).map((appt) => (
            <View key={appt.id} style={styles.appointmentItem}>
              <View style={styles.appointmentDate}>
                <Text
                  style={[
                    styles.appointmentDay,
                    {
                      color: colors.text,
                      fontSize: 16 * fontScale,
                      fontWeight: '700',
                    },
                  ]}
                >
                  {appt.date.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </Text>
                <Text
                  style={[
                    styles.appointmentTime,
                    {
                      color: colors.textSecondary,
                      fontSize: 14 * fontScale,
                    },
                  ]}
                >
                  {appt.time}
                </Text>
              </View>
              <View style={styles.appointmentInfo}>
                <Text
                  style={[
                    styles.appointmentTitle,
                    {
                      color: colors.text,
                      fontSize: 16 * fontScale,
                      fontWeight: '600',
                    },
                  ]}
                >
                  {appt.title}
                </Text>
                <Text
                  style={[
                    styles.appointmentType,
                    {
                      color: colors.textSecondary,
                      fontSize: 14 * fontScale,
                    },
                  ]}
                >
                  {appt.type}
                </Text>
              </View>
            </View>
          ))
        )}
      </Card>

      <WellnessMeterCard />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 16,
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 12,
  },
  quickActionButton: {
    flex: 1,
    minWidth: 100,
  },
  appointmentItem: {
    flexDirection: 'row',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.06)',
  },
  appointmentDate: {
    marginRight: 12,
    minWidth: 60,
  },
  appointmentDay: {
    fontSize: 16,
    fontWeight: '700',
  },
  appointmentTime: {
    fontSize: 14,
    marginTop: 2,
  },
  appointmentInfo: {
    flex: 1,
  },
  appointmentTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  appointmentType: {
    fontSize: 14,
    marginTop: 2,
  },
});