import { useEffect, useState } from 'react';
import { getComparisonData } from '@/lib/services/comparisonService';
import type { ComparisonData } from '@/lib/services/comparisonService';
import type { User } from '@/lib/db/types';

export function useComparison(user: User | null) {
  const [data, setData] = useState<ComparisonData | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      loadComparison();
    }
  }, [user]);

  const loadComparison = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const comparisonData = await getComparisonData(user);
      setData(comparisonData);
    } catch (error) {
      console.error('Error loading comparison data:', error);
    } finally {
      setLoading(false);
    }
  };

  return {
    data,
    loading,
    refresh: loadComparison,
  };
}

