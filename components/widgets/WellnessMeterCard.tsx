import React, { useMemo } from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { Card, CardTitle, CardSub } from '../ui/Card';
import { LineCard } from '../charts/LineCard';
import { useHealthStore } from '@/lib/store';
import { useUIStore } from '@/lib/store';
import { getThemeColors } from '@/lib/theme';

export function WellnessMeterCard() {
  const { symptoms } = useHealthStore();
  const { theme: themeMode, fontScale } = useUIStore();
  const systemColorScheme = useColorScheme();
  const mode = themeMode === 'dark' ? 'dark' : systemColorScheme === 'dark' ? 'dark' : 'light';
  const colors = getThemeColors(themeMode === 'high-contrast' ? 'high-contrast' : mode);

  // Calculate average wellness score (average of fatigue, mobility, mood normalized)
  const wellnessData = useMemo(() => {
    if (symptoms.length === 0) {
      return {
        average: 0,
        emoji: '😊',
        trend: [],
      };
    }

    const recentSymptoms = symptoms.slice(0, 7).reverse();
    const trend = recentSymptoms.map((symptom, index) => ({
      x: index + 1,
      y: (symptom.fatigue + symptom.mobility + symptom.mood) / 3,
    }));

    const latest = recentSymptoms[0];
    const average = (latest.fatigue + latest.mobility + latest.mood) / 3;

    let emoji = '😊';
    if (average >= 8) emoji = '😄';
    else if (average >= 6) emoji = '🙂';
    else if (average >= 4) emoji = '😐';
    else if (average >= 2) emoji = '😔';
    else emoji = '😟';

    return { average, emoji, trend };
  }, [symptoms]);

  return (
    <Card>
      <View style={styles.header}>
        <View>
          <CardTitle>Wellness Meter</CardTitle>
          <CardSub>Weekly check-in trend</CardSub>
        </View>
        <View style={styles.emojiContainer}>
          <Text style={[styles.emoji, { fontSize: 32 * fontScale }]}>{wellnessData.emoji}</Text>
          <Text
            style={[
              styles.score,
              {
                color: colors.text,
                fontSize: 18 * fontScale,
                fontWeight: '700',
              },
            ]}
          >
            {wellnessData.average.toFixed(1)}/10
          </Text>
        </View>
      </View>
      {wellnessData.trend.length > 0 ? (
        <LineCard
          title=""
          subtitle=""
          data={wellnessData.trend}
          height={120}
          color={colors.primary}
        />
      ) : (
        <View
          style={[
            styles.emptyChart,
            {
              backgroundColor: colors.primarySoft,
              height: 120,
              borderRadius: 14,
              justifyContent: 'center',
              alignItems: 'center',
            },
          ]}
        >
          <Text
            style={[
              styles.emptyText,
              {
                color: colors.textSecondary,
                fontSize: 14 * fontScale,
              },
            ]}
          >
            No data yet. Log your symptoms to see your wellness trend.
          </Text>
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  emojiContainer: {
    alignItems: 'center',
  },
  emoji: {
    fontSize: 32,
  },
  score: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 4,
  },
  emptyChart: {
    height: 120,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});
