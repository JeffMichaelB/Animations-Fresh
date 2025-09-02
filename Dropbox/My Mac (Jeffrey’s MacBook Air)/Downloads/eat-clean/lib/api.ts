// API adapter layer - switches between mock and live data sources
import * as mocks from './mocks';
import { DATA_SOURCE } from '../app/constants/dataSource';

// Re-export types (these are the same regardless of data source)
export type {
  AgeBand,
  Product,
  ScoreBreakdown,
  ScoreSummary,
  Swap,
  WeeklyInsights,
  ScanHistoryItem,
  TopPickCategory,
} from './mocks';

// Re-export constants
export { TOP_PICK_CATEGORIES } from './mocks';

// Live API implementations (placeholder stubs)
function createLiveStub(functionName: string) {
  return () => {
    throw new Error(`Live API not implemented - ${functionName}`);
  };
}

// Export functions based on DATA_SOURCE
export const getProductById =
  DATA_SOURCE === 'mocks' ? mocks.getProductById : createLiveStub('getProductById');

export const getProductByBarcode =
  DATA_SOURCE === 'mocks' ? mocks.getProductByBarcode : createLiveStub('getProductByBarcode');

export const getScore = DATA_SOURCE === 'mocks' ? mocks.getScore : createLiveStub('getScore');

export const getSwaps = DATA_SOURCE === 'mocks' ? mocks.getSwaps : createLiveStub('getSwaps');

export const getRecentScans =
  DATA_SOURCE === 'mocks' ? mocks.getRecentScans : createLiveStub('getRecentScans');

export const getScanHistory =
  DATA_SOURCE === 'mocks' ? mocks.getScanHistory : createLiveStub('getScanHistory');

export const getTopByCategory =
  DATA_SOURCE === 'mocks' ? mocks.getTopByCategory : createLiveStub('getTopByCategory');

export const getWeeklyInsights =
  DATA_SOURCE === 'mocks' ? mocks.getWeeklyInsights : createLiveStub('getWeeklyInsights');

// Convenience helper types derived from function returns:
export type RecentScan = Awaited<ReturnType<typeof getRecentScans>>[number];
export type ScanHistoryItemFromAPI = Awaited<ReturnType<typeof getScanHistory>>[number];
