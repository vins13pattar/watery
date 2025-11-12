import { useEffect, useState } from 'react';
import { pushToCloud, pullFromCloud } from '@/lib/services/syncService';
import { cloudApiClient } from '@/lib/api/cloudClient';
import type { User } from '@/lib/db/types';

export interface SyncStatus {
  syncing: boolean;
  lastSync: Date | null;
  error: string | null;
  enabled: boolean;
}

export function useSync(user: User | null) {
  const [status, setStatus] = useState<SyncStatus>({
    syncing: false,
    lastSync: null,
    error: null,
    enabled: cloudApiClient.isConfigured(),
  });

  const sync = async () => {
    if (!user || !status.enabled) return;

    try {
      setStatus((prev) => ({ ...prev, syncing: true, error: null }));
      
      // Pull first, then push
      await pullFromCloud(user.id);
      await pushToCloud(user.id);
      
      setStatus((prev) => ({
        ...prev,
        syncing: false,
        lastSync: new Date(),
        error: null,
      }));
    } catch (error) {
      console.error('Sync error:', error);
      setStatus((prev) => ({
        ...prev,
        syncing: false,
        error: error instanceof Error ? error.message : 'Sync failed',
      }));
    }
  };

  const enableSync = () => {
    if (cloudApiClient.isConfigured()) {
      setStatus((prev) => ({ ...prev, enabled: true }));
    }
  };

  const disableSync = () => {
    setStatus((prev) => ({ ...prev, enabled: false }));
  };

  return {
    ...status,
    sync,
    enableSync,
    disableSync,
  };
}

