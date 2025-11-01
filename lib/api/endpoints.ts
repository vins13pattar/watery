/**
 * API endpoint definitions
 */
export const API_ENDPOINTS = {
  // Sync endpoints
  SYNC_PUSH: '/api/sync/push',
  SYNC_PULL: '/api/sync/pull',
  
  // Comparison endpoints
  COMPARISON_ANONYMOUS: '/api/comparison/anonymous',
  COMPARISON_STATS: '/api/comparison/stats',
  
  // Health check
  HEALTH: '/api/health',
} as const;

export type ApiEndpoint = typeof API_ENDPOINTS[keyof typeof API_ENDPOINTS];

