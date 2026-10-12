import type { AcApWebworkerFiles } from './AcApDocManager';
/** Default worker script URLs used when `webworkerFileUrls` is omitted. */
export declare const DEFAULT_WEBWORKER_FILE_URLS: Required<AcApWebworkerFiles>;
/**
 * Resolves configured worker URLs to strings, falling back to {@link DEFAULT_WEBWORKER_FILE_URLS}.
 */
export declare function resolveWebworkerFileUrls(webworkerFileUrls?: AcApWebworkerFiles): string[];
/** Clears the module-level success cache (e.g. when the doc manager is destroyed). */
export declare function resetWebworkerReadinessCache(): void;
/**
 * Returns true when all configured worker scripts respond successfully.
 *
 * Uses HEAD requests to avoid downloading large worker bundles. Successful
 * results are cached for the current page lifecycle; failures are not cached
 * so transient network errors can be retried.
 */
export declare function checkWebworkerReadiness(webworkerFileUrls?: AcApWebworkerFiles): Promise<boolean>;
//# sourceMappingURL=AcApWebworkerReadiness.d.ts.map