import { productNames } from './demo';
import type { ProductPerformance, Analytics } from './demo';
// Preserved dashboard fixtures; customer switching changes identity, not source data.
export const products: ProductPerformance[] = productNames.map((product, i) => ({ product, sessions: 12480 - i * 873, conversion: 3.84 - i * .17, gross: 10482 - i * 733, unitsSold: 420 - i * 31 }));
export const analytics: Analytics = { traffic: [24, 14.5, 9.3, 3.1, 12.1, 20.3, 23.5], agents: [{ name: 'Dots', count: '43.8k' }, { name: 'Grok Bots', count: '32.7k' }, { name: 'Muse', count: '25.6k' }, { name: 'Other', count: '19.4k' }], revenue: 62849.71 };
export const revenueSummary = { weekly: 12956.23, weeklyChange: 36, monthlyChange: 16 };
