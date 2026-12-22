import { NPM_KNOWN, NPM_PACKAGE, NPM_SINCE } from './content';

/**
 * Exact downloads to date. npm answers for at most 18 months at a time, so this adds up
 * one request per year and the total stays right as the package gets older.
 */
export async function npmDownloads(signal?: AbortSignal) {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const thisYear = Number(today.slice(0, 4));
    const years = Array.from({ length: thisYear - NPM_SINCE + 1 }, (_, i) => NPM_SINCE + i);
    const totals = await Promise.all(
      years.map(async (year) => {
        const end = year === thisYear ? today : `${year}-12-31`;
        const response = await fetch(
          `https://api.npmjs.org/downloads/point/${year}-01-01:${end}/${NPM_PACKAGE}`,
          { signal },
        );
        if (!response.ok) throw new Error(`npm answered ${response.status}`);
        return Number((await response.json()).downloads);
      }),
    );
    const total = totals.reduce((sum, count) => sum + count, 0);
    return total >= NPM_KNOWN ? total : NPM_KNOWN;
  } catch {
    return NPM_KNOWN;
  }
}
