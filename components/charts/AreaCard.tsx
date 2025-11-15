import React from 'react';
import { View, StyleSheet, useColorScheme } from 'react-native';
import { VictoryChart, VictoryArea, VictoryAxis, VictoryTheme } from 'victory-native';
import { Card, CardTitle, CardSub } from '../ui/Card';
import { useUIStore } from '@/lib/store';
import { getThemeColors } from '@/lib/theme';

interface AreaCardProps {
  title: string;
  subtitle?: string;
  data: Array<{ x: number | string; y: number }>;
  color?: string;
  height?: number;
}

export function AreaCard({ title, subtitle, data, color, height = 160 }: AreaCardProps) {
  const { theme: themeMode } = useUIStore();
  const systemColorScheme = useColorScheme();
  const mode = themeMode === 'dark' ? 'dark' : systemColorScheme === 'dark' ? 'dark' : 'light';
  const colors = getThemeColors(themeMode === 'high-contrast' ? 'high-contrast' : mode);
  const chartColor = color || colors.primary;

  return (
    <Card>
      <CardTitle>{title}</CardTitle>
      {subtitle && <CardSub>{subtitle}</CardSub>}
      <View style={[styles.chartContainer, { height }]}>
        <VictoryChart
          theme={VictoryTheme.material}
          height={height}
          padding={{ left: 50, right: 20, top: 20, bottom: 40 }}
        >
          <VictoryAxis
            style={{
              axis: { stroke: colors.border },
              tickLabels: { fill: colors.textSecondary, fontSize: 10 },
              grid: { stroke: colors.border, strokeDasharray: '4,4' },
            }}
          />
          <VictoryAxis
            dependentAxis
            style={{
              axis: { stroke: colors.border },
              tickLabels: { fill: colors.textSecondary, fontSize: 10 },
              grid: { stroke: colors.border, strokeDasharray: '4,4' },
            }}
          />
          <VictoryArea
            data={data}
            style={{
              data: {
                fill: chartColor,
                fillOpacity: 0.3,
                stroke: chartColor,
                strokeWidth: 2,
              },
            }}
            animate={{
              duration: 500,
              onLoad: { duration: 500 },
            }}
          />
        </VictoryChart>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  chartContainer: {
    width: '100%',
    overflow: 'hidden',
  },
});
