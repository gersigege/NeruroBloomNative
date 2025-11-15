import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, useColorScheme } from 'react-native';
import { Card, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useHealthStore } from '@/lib/store';
import { useUIStore } from '@/lib/store';
import { getThemeColors } from '@/lib/theme';
import { theme } from '@/lib/theme';

export function SymptomJournalCard() {
  const { addSymptom } = useHealthStore();
  const { theme: themeMode, fontScale } = useUIStore();
  const systemColorScheme = useColorScheme();
  const mode = themeMode === 'dark' ? 'dark' : systemColorScheme === 'dark' ? 'dark' : 'light';
  const colors = getThemeColors(themeMode === 'high-contrast' ? 'high-contrast' : mode);

  const [fatigue, setFatigue] = useState(5);
  const [mobility, setMobility] = useState(5);
  const [mood, setMood] = useState(5);
  const [notes, setNotes] = useState('');

  const handleSave = () => {
    addSymptom({
      date: new Date(),
      fatigue,
      mobility,
      mood,
      notes: notes || undefined,
    });
    setNotes('');
    // Reset to defaults
    setFatigue(5);
    setMobility(5);
    setMood(5);
  };

  const Slider = ({
    label,
    value,
    onValueChange,
  }: {
    label: string;
    value: number;
    onValueChange: (value: number) => void;
  }) => {
    return (
      <View style={styles.sliderContainer}>
        <View style={styles.sliderHeader}>
          <Text
            style={[
              styles.sliderLabel,
              {
                color: colors.text,
                fontSize: 14 * fontScale,
                fontWeight: '600',
              },
            ]}
          >
            {label}
          </Text>
          <Text
            style={[
              styles.sliderValue,
              {
                color: colors.primary,
                fontSize: 16 * fontScale,
                fontWeight: '700',
              },
            ]}
          >
            {value}/10
          </Text>
        </View>
        <View style={styles.sliderTrack}>
          {Array.from({ length: 10 }).map((_, i) => (
            <Button
              key={i}
              variant={i + 1 <= value ? 'primary' : 'outline'}
              size="sm"
              style={styles.sliderPill}
              onPress={() => onValueChange(i + 1)}
              accessibilityLabel={`Set ${label} to ${i + 1} out of 10`}
            >
              {i + 1}
            </Button>
          ))}
        </View>
      </View>
    );
  };

  return (
    <Card>
      <CardTitle>Log Symptoms</CardTitle>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Slider label="Fatigue" value={fatigue} onValueChange={setFatigue} />
        <Slider label="Mobility" value={mobility} onValueChange={setMobility} />
        <Slider label="Mood" value={mood} onValueChange={setMood} />
        <Input
          label="Notes (optional)"
          value={notes}
          onChangeText={setNotes}
          placeholder="Add any additional notes..."
          multiline
          numberOfLines={3}
          style={[
            styles.notesInput,
            {
              minHeight: theme.touchTarget.min * 2,
            },
          ]}
        />
        <Button
          onPress={handleSave}
          style={styles.saveButton}
          accessibilityLabel="Save symptom entry"
        >
          Save Entry
        </Button>
      </ScrollView>
    </Card>
  );
}

const styles = StyleSheet.create({
  sliderContainer: {
    marginBottom: 20,
  },
  sliderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sliderLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  sliderValue: {
    fontSize: 16,
    fontWeight: '700',
  },
  sliderTrack: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  sliderPill: {
    flex: 1,
    minWidth: 44,
    maxWidth: 60,
  },
  notesInput: {
    marginTop: 8,
    textAlignVertical: 'top',
  },
  saveButton: {
    marginTop: 16,
  },
});
