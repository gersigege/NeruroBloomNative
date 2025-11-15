import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  RefreshControl,
  useColorScheme,
  Switch,
} from 'react-native';
import { Card, CardTitle, CardSub } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { useUIStore } from '@/lib/store';
import { getThemeColors } from '@/lib/theme';

export default function CommunityScreen() {
  const { theme: themeMode, fontScale } = useUIStore();
  const systemColorScheme = useColorScheme();
  const mode = themeMode === 'dark' ? 'dark' : systemColorScheme === 'dark' ? 'dark' : 'light';
  const colors = getThemeColors(themeMode === 'high-contrast' ? 'high-contrast' : mode);
  const [refreshing, setRefreshing] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(true);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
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
        <View style={styles.anonymousHeader}>
          <View style={styles.anonymousInfo}>
            <CardTitle>Post Anonymously</CardTitle>
            <CardSub>Your identity will be hidden from other users</CardSub>
          </View>
          <Switch
            value={isAnonymous}
            onValueChange={setIsAnonymous}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor="#FFFFFF"
            accessibilityLabel="Toggle anonymous posting"
            accessibilityHint={
              isAnonymous
                ? 'Currently posting anonymously. Turn off to show your name.'
                : 'Currently showing your name. Turn on to post anonymously.'
            }
          />
        </View>
      </Card>

      <Card>
        <CardTitle>Community Feed</CardTitle>
        <CardSub>Read-only feed (coming soon)</CardSub>
        <View style={styles.emptyState}>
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
            The community feed is coming soon. Connect with others, share experiences, and find
            support.
          </Text>
        </View>
      </Card>

      <Card>
        <CardTitle>Popular Topics</CardTitle>
        <View style={styles.topics}>
          {['Exercise Tips', 'Medication Support', 'Daily Motivation', 'Wellness Journey'].map(
            (topic) => (
              <View
                key={topic}
                style={[
                  styles.topicChip,
                  {
                    backgroundColor: colors.primarySoft,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.topicText,
                    {
                      color: colors.text,
                      fontSize: 14 * fontScale,
                    },
                  ]}
                >
                  #{topic}
                </Text>
              </View>
            )
          )}
        </View>
      </Card>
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
  anonymousHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  anonymousInfo: {
    flex: 1,
    marginRight: 16,
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
  },
  topics: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  topicChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
  },
  topicText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
