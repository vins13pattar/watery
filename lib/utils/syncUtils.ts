/**
 * Resolve sync conflicts using last-write-wins strategy
 */
export function resolveConflict<T extends { updatedAt: number }>(
  local: T,
  remote: T
): T {
  // Last write wins
  return local.updatedAt >= remote.updatedAt ? local : remote;
}

/**
 * Merge arrays of records, handling conflicts
 */
export function mergeRecords<T extends { id: string; updatedAt: number }>(
  local: T[],
  remote: T[]
): T[] {
  const merged = new Map<string, T>();

  // Add local records
  local.forEach((record) => {
    merged.set(record.id, record);
  });

  // Merge remote records
  remote.forEach((remoteRecord) => {
    const localRecord = merged.get(remoteRecord.id);
    
    if (!localRecord) {
      // New record from remote
      merged.set(remoteRecord.id, remoteRecord);
    } else {
      // Conflict resolution
      merged.set(
        remoteRecord.id,
        resolveConflict(localRecord, remoteRecord)
      );
    }
  });

  return Array.from(merged.values());
}

/**
 * Get records that need to be synced (pending status)
 */
export function getPendingRecords<T extends { syncStatus?: string }>(
  records: T[]
): T[] {
  return records.filter((record) => record.syncStatus === 'pending');
}

/**
 * Check if sync is needed
 */
export function needsSync<T extends { syncStatus?: string }>(
  records: T[]
): boolean {
  return records.some((record) => record.syncStatus === 'pending');
}

