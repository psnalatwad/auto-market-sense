import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Activity } from 'lucide-react';
import { Action } from '@/lib/analytics';

interface ActionsLogProps {
  actions: Action[];
}

export function ActionsLog({ actions }: ActionsLogProps) {
  const recentActions = actions.slice(-10).reverse();

  if (recentActions.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Actions Log</CardTitle>
          <CardDescription>No actions recorded yet</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Actions Log</CardTitle>
        <CardDescription>Recent automated actions (last 10)</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px] pr-4">
          <div className="space-y-3">
            {recentActions.map((action) => (
              <div
                key={action.id}
                className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 border border-border"
              >
                <div className="mt-0.5">
                  <Activity className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">{action.type}</span>
                    <Badge variant={action.dry_run ? "outline" : "default"} className="text-xs">
                      {action.dry_run ? 'Dry Run' : 'Applied'}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground mb-1">
                    {new Date(action.timestamp).toLocaleString()}
                  </div>
                  {action.payload?.note && (
                    <div className="text-xs text-foreground/80 truncate">
                      {action.payload.note}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
