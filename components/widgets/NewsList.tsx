import React from 'react';
import { View, Text, StyleSheet, Pressable, Linking, useColorScheme } from 'react-native';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Skeleton } from '../ui/Skeleton';
import { useUIStore } from '@/lib/store';
import { getThemeColors } from '@/lib/theme';
import type { NewsItem } from '@/lib/api';

interface NewsListProps {
  items: NewsItem[];
  isLoading?: boolean;
}

export function NewsList({ items, isLoading }: NewsListProps) {
  const { theme: themeMode, fontScale } = useUIStore();
  const systemColorScheme = useColorScheme();
  const mode = themeMode === 'dark' ? 'dark' : systemColorScheme === 'dark' ? 'dark' : 'light';
  const colors = getThemeColors(themeMode === 'high-contrast' ? 'high-contrast' : mode);

  const handlePress = async (url: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'research':
        return 'primary';
      case 'lifestyle':
        return 'success';
      case 'nutrition':
        return 'warning';
      default:
        return 'default';
    }
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        {[1, 2, 3].map((i) => (
          <Card key={i} style={styles.newsCard}>
            <Skeleton width="70%" height={20} style={{ marginBottom: 8 }} />
            <Skeleton width="50%" height={16} style={{ marginBottom: 12 }} />
            <Skeleton width="100%" height={14} style={{ marginBottom: 4 }} />
            <Skeleton width="90%" height={14} />
          </Card>
        ))}
      </View>
    );
  }

  if (items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text
          style={[
            styles.emptyText,
            {
              color: colors.textSecondary,
              fontSize: 14 * fontScale,
            },
          ]}
        >
          No news available at this time.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {items.map((item) => (
        <Pressable
          key={item.id}
          onPress={() => handlePress(item.url)}
          accessibilityRole="link"
          accessibilityLabel={`Read article: ${item.title}`}
          accessibilityHint={`Opens ${item.source} article in browser`}
        >
          <Card
            style={[
              styles.newsCard,
              {
                borderColor: colors.border,
              },
            ]}
          >
            <View style={styles.newsHeader}>
              <Badge variant={getCategoryColor(item.category) as any} size="sm">
                {item.category}
              </Badge>
              <Text
                style={[
                  styles.source,
                  {
                    color: colors.textSecondary,
                    fontSize: 12 * fontScale,
                  },
                ]}
              >
                {item.source}
              </Text>
            </View>
            <Text
              style={[
                styles.title,
                {
                  color: colors.text,
                  fontSize: 16 * fontScale,
                  fontWeight: '700',
                  marginTop: 8,
                  marginBottom: 8,
                },
              ]}
            >
              {item.title}
            </Text>
            <Text
              style={[
                styles.summary,
                {
                  color: colors.textSecondary,
                  fontSize: 14 * fontScale,
                },
              ]}
              numberOfLines={2}
            >
              {item.summary}
            </Text>
          </Card>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  newsCard: {
    marginBottom: 0,
  },
  newsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  source: {
    fontSize: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 8,
    marginBottom: 8,
  },
  summary: {
    fontSize: 14,
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
  },
});
