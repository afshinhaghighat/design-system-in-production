declare const process: { env?: Record<string, string | undefined> } | undefined;

/** True unless the bundler has replaced NODE_ENV with "production". Safe without a bundler. */
export const isDev = (): boolean =>
  typeof process === 'undefined' || process?.env?.NODE_ENV !== 'production';

export function warnOnce(key: string, message: string): void {
  if (!isDev() || warned.has(key)) return;
  warned.add(key);
  console.warn(`[kiln] ${message}`);
}
const warned = new Set<string>();
