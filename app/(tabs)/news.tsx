import React, { useState } from 'react';
import {
  ScrollView,
  View,
  StyleSheet,
  RefreshControl,
  useColorScheme,
  Pressable,
  Text,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { NewsList } from '@/components/widgets/NewsList';
import { Card, CardTitle } from '@/components/ui/Card';
import { useUIStore } from '@/lib/store';
import { getThemeColors } from '@/lib/theme';
import { api, queryKeys } from '@/lib/api';

type NewsCategory = 'research' | 'lifestyle' | 'nutrition' | undefined;

export default function NewsScreen() {
  const { theme: themeMode, fontScale } = useUIStore();
  const systemColorScheme = useColorScheme();
  const mode = themeMode === 'dark' ? 'dark' : systemColorScheme === 'dark' ? 'dark' : 'light';
  const colors = getThemeColors(themeMode === 'high-contrast' ? 'high-contrast' : mode);
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>(undefined);
  const [refreshing, setRefreshing] = useState(false);

  const {
    data: news = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: queryKeys.news(selectedCategory),
    queryFn: () => api.getNews(selectedCategory),
  });

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const categories: Array<{ label: string; value: NewsCategory }> = [
    { label: 'All', value: undefined },
    { label: 'Research', value: 'research' },
    { label: 'Lifestyle', value: 'lifestyle' },
    { label: 'Nutrition', value: 'nutrition' },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.bg }]}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
      }
    >
      <Card>
        <CardTitle>Positive News</CardTitle>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filters}
          contentContainerStyle={styles.filtersContent}
        >
          {categories.map((category) => (
            <Pressable
              key={category.label}
              onPress={() => setSelectedCategory(category.value)}
              style={[
                styles.filterChip,
                selectedCategory === category.value && {
                  backgroundColor: colors.primary,
                },
                {
                  borderColor: colors.border,
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel={`Filter news by ${category.label}`}
              accessibilityState={{ selected: selectedCategory === category.value }}
            >
              <Text
                style={[
                  styles.filterText,
                  {
                    color:
                      selectedCategory === category.value ? '#FFFFFF' : colors.text,
                    fontSize: 14 * fontScale,
                  },
                ]}
              >
                {category.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </Card>

      <NewsList items={news} isLoading={isLoading} />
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
  filters: {
    marginTop: 12,
  },
  filtersContent: {
    gap: 8,
    paddingRight: 16,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    minHeight: 44,
    justifyContent: 'center',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
