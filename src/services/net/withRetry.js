/**
 * Runs an async task with timeout + exponential backoff.
 * withRetry(() => firestore().collection('users').doc(id).get(), { retries: 2, timeoutMs: 10000 })
 */
export const withTimeout = (promise, ms, label = 'request') =>
  Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(Object.assign(new Error(`${label} timed out`), { code: 'timeout' })), ms)),
  ]);

export async function withRetry(task, { retries = 2, timeoutMs = 10000, baseDelayMs = 600, label } = {}) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await withTimeout(task(), timeoutMs, label);
    } catch (e) {
      lastError = e;
      if (attempt < retries) await new Promise(r => setTimeout(r, baseDelayMs * 2 ** attempt));
    }
  }
  throw lastError;
}

// Turns any error into one short, parent-friendly sentence.
export const friendlyMessage = e => {
  const code = e?.code || '';
  if (code === 'timeout' || /network|unavailable|offline/i.test(code + (e?.message || ''))) return 'Please check your internet connection and try again.';
  if (/permission-denied/.test(code)) return "We couldn't reach your saved data (access was refused). Please try again later.";
  if (/unauthenticated/.test(code)) return 'Please log in again.';
  return 'Something went wrong. Please try again.';
};
