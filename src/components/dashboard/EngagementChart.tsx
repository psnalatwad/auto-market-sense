import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { SocialMetric } from '@/lib/analytics';

interface EngagementChartProps {
  data: SocialMetric[];
}

export function EngagementChart({ data }: EngagementChartProps) {
  const chartData = React.useMemo(() => {
    const hourlyEngagement: Record<number, number> = {};

    data.forEach(metric => {
      const hour = new Date(metric.date).getHours();
      hourlyEngagement[hour] = (hourlyEngagement[hour] || 0) + metric.engagement;
    });

    return Object.entries(hourlyEngagement)
      .map(([hour, engagement]) => ({
        hour: `${hour}:00`,
        engagement
      }))
      .sort((a, b) => parseInt(a.hour) - parseInt(b.hour));
  }, [data]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Social Engagement by Hour</CardTitle>
        <CardDescription>Total engagement aggregated by hour of day</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis dataKey="hour" className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: 'var(--radius)'
              }}
            />
            <Bar 
              dataKey="engagement" 
              fill="hsl(var(--primary))"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

import React from 'react';
