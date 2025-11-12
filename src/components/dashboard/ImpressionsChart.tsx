import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { SearchMetric } from '@/lib/analytics';

interface ImpressionsChartProps {
  data: SearchMetric[];
}

const COLORS = ['hsl(217 91% 60%)', 'hsl(262 83% 58%)', 'hsl(142 76% 36%)', 'hsl(24 96% 53%)', 'hsl(336 86% 58%)'];

export function ImpressionsChart({ data }: ImpressionsChartProps) {
  // Transform data for recharts
  const chartData = React.useMemo(() => {
    const dateMap: Record<string, any> = {};
    
    data.forEach(metric => {
      if (!dateMap[metric.date]) {
        dateMap[metric.date] = { date: metric.date };
      }
      dateMap[metric.date][metric.keyword] = metric.impressions;
    });

    return Object.values(dateMap).sort((a, b) => a.date.localeCompare(b.date));
  }, [data]);

  const keywords = React.useMemo(() => {
    return Array.from(new Set(data.map(m => m.keyword)));
  }, [data]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Search Impressions Timeline</CardTitle>
        <CardDescription>Daily impressions by keyword over the last 30 days</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis 
              dataKey="date" 
              className="text-xs"
              tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            />
            <YAxis className="text-xs" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: 'var(--radius)'
              }}
            />
            <Legend />
            {keywords.map((keyword, idx) => (
              <Line
                key={keyword}
                type="monotone"
                dataKey={keyword}
                stroke={COLORS[idx % COLORS.length]}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

import React from 'react';
