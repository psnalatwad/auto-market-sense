import { useEffect } from 'react';
import { useAnalytics } from '@/contexts/AnalyticsContext';
import { Button } from '@/components/ui/button';
import { MetricsCard } from '@/components/dashboard/MetricsCard';
import { ImpressionsChart } from '@/components/dashboard/ImpressionsChart';
import { EngagementChart } from '@/components/dashboard/EngagementChart';
import { TrendingKeywords } from '@/components/dashboard/TrendingKeywords';
import { PostTimeRecommendations } from '@/components/dashboard/PostTimeRecommendations';
import { ActionsLog } from '@/components/dashboard/ActionsLog';
import { Database, TrendingUp, Clock, RefreshCw, Zap } from 'lucide-react';
import { toast } from 'sonner';

const Index = () => {
  const {
    searchMetrics,
    socialMetrics,
    actions,
    loadSampleData,
    addAction,
    getTrendingKeywords,
    getPostTimeRecommendations
  } = useAnalytics();

  const trendingKeywords = getTrendingKeywords();
  const postTimeRecommendations = getPostTimeRecommendations();

  const handleLoadSample = () => {
    loadSampleData();
    toast.success('Sample data loaded successfully!');
  };

  const handleApplyTopSuggestion = () => {
    const topKeyword = trendingKeywords[0];
    if (topKeyword) {
      addAction(
        'reschedule_post',
        { note: `Promote keyword: ${topKeyword.keyword}` },
        true
      );
      toast.success('Action logged (dry-run mode)', {
        description: `Promoting keyword: ${topKeyword.keyword}`
      });
    } else {
      addAction(
        'reschedule_post',
        { note: 'Generic action - no trending keywords' },
        true
      );
      toast.info('Action logged (dry-run mode)');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-gradient-to-r from-background to-secondary/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Autonomous Marketing Dashboard
              </h1>
              <p className="text-muted-foreground mt-1">
                AI-powered analytics and optimization
              </p>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleLoadSample} variant="outline">
                <Database className="mr-2 h-4 w-4" />
                Load Sample Data
              </Button>
              <Button onClick={handleApplyTopSuggestion}>
                <Zap className="mr-2 h-4 w-4" />
                Apply Top Suggestion
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <MetricsCard
            title="Search Metrics"
            value={searchMetrics.length.toLocaleString()}
            icon={Database}
            description="Total search data points"
          />
          <MetricsCard
            title="Social Metrics"
            value={socialMetrics.length.toLocaleString()}
            icon={TrendingUp}
            description="Total social data points"
          />
          <MetricsCard
            title="Trending Keywords"
            value={trendingKeywords.length}
            icon={TrendingUp}
            description="Keywords with growth"
          />
          <MetricsCard
            title="Actions Logged"
            value={actions.length}
            icon={Clock}
            description="Automation actions"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <ImpressionsChart data={searchMetrics} />
          <EngagementChart data={socialMetrics} />
        </div>

        {/* Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <TrendingKeywords keywords={trendingKeywords} />
          <PostTimeRecommendations recommendations={postTimeRecommendations} />
        </div>

        {/* Actions Log */}
        <ActionsLog actions={actions} />
      </div>
    </div>
  );
};

export default Index;
