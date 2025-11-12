export interface SearchMetric {
  date: string;
  keyword: string;
  impressions: number;
  clicks: number;
  ctr: number;
}

export interface SocialMetric {
  date: string;
  channel: string;
  content_id: string;
  engagement: number;
  shares: number;
  likes: number;
}

export interface TrendingKeyword {
  keyword: string;
  slope: number;
  recent_impressions: number;
  score: number;
}

export interface PostTimeRecommendation {
  hour: number;
  engagement: number;
}

export interface Action {
  id: string;
  type: string;
  payload: Record<string, any>;
  dry_run: boolean;
  timestamp: string;
  applied: boolean;
}

export function detectTrendingKeywords(
  searchMetrics: SearchMetric[],
  daysWindow: number = 14,
  topK: number = 5
): TrendingKeyword[] {
  if (searchMetrics.length === 0) return [];

  const now = new Date();
  const cutoff = new Date(now.getTime() - daysWindow * 24 * 60 * 60 * 1000);

  // Group by keyword
  const keywordGroups = searchMetrics.reduce((acc, metric) => {
    const metricDate = new Date(metric.date);
    if (metricDate < cutoff) return acc;
    
    if (!acc[metric.keyword]) acc[metric.keyword] = [];
    acc[metric.keyword].push(metric);
    return acc;
  }, {} as Record<string, SearchMetric[]>);

  const results: TrendingKeyword[] = [];

  for (const [keyword, metrics] of Object.entries(keywordGroups)) {
    if (metrics.length < 2) continue;

    // Sort by date
    const sorted = metrics.sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    // Calculate linear regression slope
    const startDate = new Date(sorted[0].date).getTime();
    const x = sorted.map(m => (new Date(m.date).getTime() - startDate) / (24 * 60 * 60 * 1000));
    const y = sorted.map(m => m.impressions);

    const n = x.length;
    const sumX = x.reduce((a, b) => a + b, 0);
    const sumY = y.reduce((a, b) => a + b, 0);
    const sumXY = x.reduce((sum, xi, i) => sum + xi * y[i], 0);
    const sumX2 = x.reduce((sum, xi) => sum + xi * xi, 0);

    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const recentImpressions = sorted[sorted.length - 1].impressions;
    const score = slope * recentImpressions;

    results.push({
      keyword,
      slope,
      recent_impressions: recentImpressions,
      score
    });
  }

  return results
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}

export function recommendPostTimes(
  socialMetrics: SocialMetric[],
  topK: number = 3
): PostTimeRecommendation[] {
  if (socialMetrics.length === 0) return [];

  // Group by hour and sum engagement
  const hourlyEngagement = socialMetrics.reduce((acc, metric) => {
    const hour = new Date(metric.date).getHours();
    acc[hour] = (acc[hour] || 0) + metric.engagement;
    return acc;
  }, {} as Record<number, number>);

  return Object.entries(hourlyEngagement)
    .map(([hour, engagement]) => ({ hour: parseInt(hour), engagement }))
    .sort((a, b) => b.engagement - a.engagement)
    .slice(0, topK);
}

export function generateSampleData(): {
  search: SearchMetric[];
  social: SocialMetric[];
} {
  const search: SearchMetric[] = [];
  const social: SocialMetric[] = [];

  const keywords = [
    'ai tools',
    'social optimization',
    'seo tips',
    'cloud costs',
    'marketing automation'
  ];

  const channels = ['twitter', 'facebook'];
  const baseDate = new Date();

  // Generate 30 days of search data
  for (let d = 0; d < 30; d++) {
    const date = new Date(baseDate);
    date.setDate(date.getDate() - (29 - d));
    const dateStr = date.toISOString().split('T')[0];

    for (const keyword of keywords) {
      const trend = keyword === 'social optimization' ? 0.5 : 0.2;
      const impressions = Math.max(
        0,
        Math.floor(100 + (Math.random() - 0.5) * 60 + d * trend)
      );
      const clicks = Math.floor(impressions * (0.05 + Math.random() * 0.05));

      search.push({
        date: dateStr,
        keyword,
        impressions,
        clicks,
        ctr: impressions > 0 ? clicks / impressions : 0
      });
    }
  }

  // Generate 30 days of social data
  for (let d = 0; d < 30; d++) {
    const date = new Date(baseDate);
    date.setDate(date.getDate() - (29 - d));

    for (const hour of [8, 12, 18, 21]) {
      for (const channel of channels) {
        date.setHours(hour, 0, 0, 0);
        const hourBoost = hour === 18 ? 30 : 0;
        const engagement = Math.max(
          0,
          Math.floor(20 + (Math.random() - 0.5) * 20 + hourBoost)
        );

        social.push({
          date: date.toISOString(),
          channel,
          content_id: `post-${d}-${hour}-${channel}`,
          engagement,
          shares: Math.floor(engagement * 0.1),
          likes: Math.floor(engagement * 0.5)
        });
      }
    }
  }

  return { search, social };
}
