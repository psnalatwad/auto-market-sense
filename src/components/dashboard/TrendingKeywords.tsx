import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { TrendingKeyword } from '@/lib/analytics';

interface TrendingKeywordsProps {
  keywords: TrendingKeyword[];
}

export function TrendingKeywords({ keywords }: TrendingKeywordsProps) {
  if (keywords.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Trending Keywords</CardTitle>
          <CardDescription>No data available</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Trending Keywords</CardTitle>
        <CardDescription>Keywords with highest growth momentum</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {keywords.map((kw, idx) => (
            <div
              key={kw.keyword}
              className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground font-bold text-sm">
                  {idx + 1}
                </div>
                <div>
                  <div className="font-medium">{kw.keyword}</div>
                  <div className="text-sm text-muted-foreground">
                    {kw.recent_impressions.toLocaleString()} recent impressions
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {kw.slope > 0 ? (
                  <TrendingUp className="h-5 w-5 text-green-500" />
                ) : (
                  <TrendingDown className="h-5 w-5 text-orange-500" />
                )}
                <Badge variant={kw.slope > 0 ? "default" : "secondary"}>
                  {kw.slope > 0 ? '+' : ''}{kw.slope.toFixed(2)}/day
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
