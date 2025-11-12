import React, { createContext, useContext, useState, ReactNode } from 'react';
import {
  SearchMetric,
  SocialMetric,
  Action,
  TrendingKeyword,
  PostTimeRecommendation,
  detectTrendingKeywords,
  recommendPostTimes,
  generateSampleData
} from '@/lib/analytics';

interface AnalyticsContextType {
  searchMetrics: SearchMetric[];
  socialMetrics: SocialMetric[];
  actions: Action[];
  loadSampleData: () => void;
  addAction: (type: string, payload: Record<string, any>, dryRun: boolean) => void;
  getTrendingKeywords: () => TrendingKeyword[];
  getPostTimeRecommendations: () => PostTimeRecommendation[];
}

const AnalyticsContext = createContext<AnalyticsContextType | undefined>(undefined);

export function AnalyticsProvider({ children }: { children: ReactNode }) {
  const [searchMetrics, setSearchMetrics] = useState<SearchMetric[]>([]);
  const [socialMetrics, setSocialMetrics] = useState<SocialMetric[]>([]);
  const [actions, setActions] = useState<Action[]>([]);

  const loadSampleData = () => {
    const { search, social } = generateSampleData();
    setSearchMetrics(search);
    setSocialMetrics(social);
  };

  const addAction = (type: string, payload: Record<string, any>, dryRun: boolean) => {
    const action: Action = {
      id: crypto.randomUUID(),
      type,
      payload,
      dry_run: dryRun,
      timestamp: new Date().toISOString(),
      applied: !dryRun
    };
    setActions(prev => [...prev, action]);
  };

  const getTrendingKeywords = () => {
    return detectTrendingKeywords(searchMetrics);
  };

  const getPostTimeRecommendations = () => {
    return recommendPostTimes(socialMetrics);
  };

  return (
    <AnalyticsContext.Provider
      value={{
        searchMetrics,
        socialMetrics,
        actions,
        loadSampleData,
        addAction,
        getTrendingKeywords,
        getPostTimeRecommendations
      }}
    >
      {children}
    </AnalyticsContext.Provider>
  );
}

export function useAnalytics() {
  const context = useContext(AnalyticsContext);
  if (!context) {
    throw new Error('useAnalytics must be used within AnalyticsProvider');
  }
  return context;
}
