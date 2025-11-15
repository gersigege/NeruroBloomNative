import React from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  RefreshControl,
  useColorScheme,
  Pressable,
  Alert,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { SymptomJournalCard } from '@/components/widgets/SymptomJournalCard';
import { MedReminderCard } from '@/components/widgets/MedReminderCard';
import { AreaCard } from '@/components/charts/AreaCard';
import { useHealthStore } from '@/lib/store';
import { useUIStore } from '@/lib/store';
import { getThemeColors } from '@/lib/theme';
import { Button } from '@/components/ui/Button';

export default function HealthScreen() {
  const { theme: themeMode } = useUIStore();
  const { symptoms } = useHealthStore();
  const systemColorScheme = useColorScheme();
  const mode = themeMode === 'dark' ? 'dark' : systemColorScheme === 'dark' ? 'dark' : 'light';
  const colors = getThemeColors(themeMode === 'high-contrast' ? 'high-contrast' : mode);
  const [refreshing, setRefreshing] = React.useState(false);

  // Prepare chart data for fatigue trend (7 and 30 day views)
  const fatigue7Day = symptoms
    .slice(0, 7)
    .reverse()
    .map((symptom, index) => ({
      x: index + 1,
      y: symptom.fatigue,
    }));

  const fatigue30Day = symptoms
    .slice(0, 30)
    .reverse()
    .map((symptom, index) => ({
      x: index + 1,
      y: symptom.fatigue,
    }));

  const [viewDays, setViewDays] = React.useState<7 | 30>(7);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const handleExportPDF = () => {
    Alert.alert(
      'Export PDF',
      'This feature will export your health data as a PDF. Coming soon!',
      [{ text: 'OK' }]
    );
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.bg }]}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
      }
    >
      <SymptomJournalCard />

      <View style={styles.chartControls}>
        <Pressable
          onPress={() => setViewDays(7)}
          style={[
            styles.chartButton,
            viewDays === 7 && {
              backgroundColor: colors.primary,
            },
            {
              borderColor: colors.border,
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel="View 7 day chart"
          accessibilityState={{ selected: viewDays === 7 }}
        >
          <View
            style={[
              styles.chartButtonContent,
              viewDays === 7 && {
                backgroundColor: colors.primary,
              },
            ]}
          />
        </Pressable>
        <Pressable
          onPress={() => setViewDays(30)}
          style={[
            styles.chartButton,
            viewDays === 30 && {
              backgroundColor: colors.primary,
            },
            {
              borderColor: colors.border,
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel="View 30 day chart"
          accessibilityState={{ selected: viewDays === 30 }}
        >
          <View
            style={[
              styles.chartButtonContent,
              viewDays === 30 && {
                backgroundColor: colors.primary,
              },
            ]}
          />
        </Pressable>
      </View>

      {symptoms.length > 0 ? (
        <AreaCard
          title="Fatigue Trend"
          subtitle={`Last ${viewDays} days`}
          data={viewDays === 7 ? fatigue7Day : fatigue30Day}
          height={200}
        />
      ) : (
        <View
          style={[
            styles.emptyChart,
            {
              backgroundColor: colors.primarySoft,
              padding: 32,
              borderRadius: 20,
              alignItems: 'center',
            },
          ]}
        >
          <View
            style={[
              styles.emptyText,
              {
                color: colors.textSecondary,
              },
            ]}
          >
            Log symptoms to see your fatigue trend chart.
          </View>
        </View>
      )}

      <MedReminderCard />

      <Button
        variant="outline"
        onPress={handleExportPDF}
        style={styles.exportButton}
        accessibilityLabel="Export health data as PDF"
        accessibilityHint="Exports your symptom journal and medication data as a PDF document"
      >
        Export as PDF
      </Button>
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
  chartControls: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 4,
  },
  chartButton: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chartButtonContent: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  emptyChart: {
    padding: 32,
    borderRadius: 20,
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 14,
  },
  exportButton: {
    marginTop: 8,
  },
});
