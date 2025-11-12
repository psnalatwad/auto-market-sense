import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock } from 'lucide-react';
import { PostTimeRecommendation } from '@/lib/analytics';

interface PostTimeRecommendationsProps {
  recommendations: PostTimeRecommendation[];
}

export function PostTimeRecommendations({ recommendations }: PostTimeRecommendationsProps) {
  if (recommendations.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recommended Post Times</CardTitle>
          <CardDescription>No data available</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recommended Post Times</CardTitle>
        <CardDescription>Best hours to post based on engagement</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {recommendations.map((rec, idx) => (
            <div
              key={rec.hour}
              className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="font-medium">
                    {rec.hour.toString().padStart(2, '0')}:00
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Peak engagement time #{idx + 1}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-primary">
                  {rec.engagement.toLocaleString()}
                </div>
                <div className="text-xs text-muted-foreground">
                  total engagement
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
