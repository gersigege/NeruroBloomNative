import React from 'react';
import { View, Text, StyleSheet, Switch, ScrollView, useColorScheme } from 'react-native';
import { Card, CardTitle, CardSub } from '../ui/Card';
import { useHealthStore } from '@/lib/store';
import { useUIStore } from '@/lib/store';
import { getThemeColors } from '@/lib/theme';

export function MedReminderCard() {
  const { medications, toggleMedication } = useHealthStore();
  const { theme: themeMode, fontScale } = useUIStore();
  const systemColorScheme = useColorScheme();
  const mode = themeMode === 'dark' ? 'dark' : systemColorScheme === 'dark' ? 'dark' : 'light';
  const colors = getThemeColors(themeMode === 'high-contrast' ? 'high-contrast' : mode);

  return (
    <Card>
      <CardTitle>Medication Reminders</CardTitle>
      <CardSub>Manage your medication schedule</CardSub>
      <ScrollView showsVerticalScrollIndicator={false}>
        {medications.length === 0 ? (
          <View
            style={[
              styles.emptyState,
              {
                padding: 20,
              },
            ]}
          >
            <Text
              style={[
                styles.emptyText,
                {
                  color: colors.textSecondary,
                  fontSize: 14 * fontScale,
                  textAlign: 'center',
                },
              ]}
            >
              No medications added yet.
            </Text>
          </View>
        ) : (
          medications.map((med) => (
            <View
              key={med.id}
              style={[
                styles.medItem,
                {
                  backgroundColor: colors.primarySoft,
                  borderColor: colors.border,
                  padding: 14,
                  borderRadius: 12,
                  marginBottom: 12,
                },
              ]}
            >
              <View style={styles.medHeader}>
                <View style={styles.medInfo}>
                  <Text
                    style={[
                      styles.medName,
                      {
                        color: colors.text,
                        fontSize: 16 * fontScale,
                        fontWeight: '700',
                      },
                    ]}
                  >
                    {med.name}
                  </Text>
                  <Text
                    style={[
                      styles.medDosage,
                      {
                        color: colors.textSecondary,
                        fontSize: 14 * fontScale,
                      },
                    ]}
                  >
                    {med.dosage}
                  </Text>
                  <Text
                    style={[
                      styles.medTimes,
                      {
                        color: colors.primary,
                        fontSize: 12 * fontScale,
                        marginTop: 4,
                      },
                    ]}
                  >
                    {med.times.join(', ')}
                  </Text>
                </View>
                <Switch
                  value={med.enabled}
                  onValueChange={() => toggleMedication(med.id)}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor="#FFFFFF"
                  accessibilityLabel={`Toggle ${med.name} reminders`}
                  accessibilityHint={
                    med.enabled ? 'Disable medication reminders' : 'Enable medication reminders'
                  }
                />
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </Card>
  );
}

const styles = StyleSheet.create({
  medItem: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  medHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  medInfo: {
    flex: 1,
  },
  medName: {
    fontSize: 16,
    fontWeight: '700',
  },
  medDosage: {
    fontSize: 14,
    marginTop: 2,
  },
  medTimes: {
    fontSize: 12,
    marginTop: 4,
  },
  emptyState: {
    padding: 20,
  },
  emptyText: {
    textAlign: 'center',
  },
});
