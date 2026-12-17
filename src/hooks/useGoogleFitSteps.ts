import { useCallback, useEffect, useRef, useState } from 'react';
import { GOOGLE_CLIENT_ID, loadGsi } from '@/features/auth/googleClient';
import type { GoogleTokenClient } from '@/features/auth/gsi';
import { useLocalStorage } from './useLocalStorage';

const FIT_SCOPE = 'https://www.googleapis.com/auth/fitness.activity.read';
const AGGREGATE_URL = 'https://www.googleapis.com/fitness/v1/users/me/dataset:aggregate';

/** How long to wait for Google before giving up and showing an error. */
const REQUEST_TIMEOUT_MS = 15000;
const TOKEN_TIMEOUT_MS = 20000;

function startOfToday(): number {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

/** Sums today's step_count.delta buckets returned by the Fit REST API. */
async function fetchTodaySteps(accessToken: string): Promise<number> {
  // Without a timeout a stalled request leaves the tile on "Syncing…" forever.
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  let res: Response;
  try {
    res = await fetch(AGGREGATE_URL, {
      signal: controller.signal,
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        aggregateBy: [{ dataTypeName: 'com.google.step_count.delta' }],
        bucketByTime: { durationMillis: 86400000 },
        startTimeMillis: startOfToday(),
        endTimeMillis: Date.now(),
      }),
    });
  } finally {
    window.clearTimeout(timer);
  }
  if (!res.ok) {
    let detail = '';
    try {
      const body = await res.json();
      detail = body?.error?.message ?? '';
    } catch {
      /* body wasn't JSON — ignore */
    }
    throw new Error(`Fit API ${res.status}${detail ? `: ${detail}` : ''}`);
  }
  const data = await res.json();
  let total = 0;
  for (const bucket of data.bucket ?? []) {
    for (const dataset of bucket.dataset ?? []) {
      for (const point of dataset.point ?? []) {
        for (const value of point.value ?? []) {
          total += value.intVal ?? 0;
        }
      }
    }
  }
  return total;
}

/**
 * Connects to Google Fit (implicit OAuth token, no backend needed — same
 * pattern as the site's Google sign-in) and pulls today's real step count.
 * The access token is short-lived and kept only in memory; the "connected"
 * flag and last-known step count persist in localStorage so the tile has
 * something to show immediately on reload while a fresh token is fetched.
 */
export function useGoogleFitSteps() {
  const [connected, setConnected] = useLocalStorage<boolean>('fs-googlefit-connected', false);
  const [steps, setSteps] = useLocalStorage<number>(`fs-googlefit-steps-${startOfToday()}`, 0);
  const [lastSynced, setLastSynced] = useLocalStorage<number | null>(
    'fs-googlefit-last-synced',
    null,
  );
  const [status, setStatus] = useState<'idle' | 'connecting' | 'syncing' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);
  const tokenClientRef = useRef<GoogleTokenClient | null>(null);
  const tokenTimerRef = useRef<number | undefined>(undefined);
  // A background refresh on page load is not a user tap, so its failure should not show a red error.
  const silentRef = useRef(false);

  const clearTokenTimer = useCallback(() => {
    window.clearTimeout(tokenTimerRef.current);
    tokenTimerRef.current = undefined;
  }, []);

  const armTokenTimer = useCallback(() => {
    clearTokenTimer();
    tokenTimerRef.current = window.setTimeout(() => {
      if (silentRef.current) {
        setStatus('idle');
        return;
      }
      setStatus('error');
      setError(
        'Google did not respond. Tap Sync now again, and allow pop-ups if your browser asks.',
      );
    }, TOKEN_TIMEOUT_MS);
  }, [clearTokenTimer]);

  const sync = useCallback(
    async (accessToken: string) => {
      setStatus('syncing');
      try {
        const total = await fetchTodaySteps(accessToken);
        setSteps(total);
        setLastSynced(Date.now());
        setStatus('idle');
        setError(null);
      } catch (err) {
        console.error('[Google Fit] sync failed:', err);
        setStatus('error');
        const message = err instanceof Error ? err.message : 'Unknown error';
        if (err instanceof DOMException && err.name === 'AbortError') {
          setError('Google Fit took too long to answer. You can log steps by hand below.');
        } else if (/^Fit API (401|403|404|410)/.test(message)) {
          // Google is retiring the Fit REST API, so a refusal here may be permanent.
          setError(
            `Google Fit refused the request (${message}). Google is retiring its Fit API, so this may not come back. You can log steps by hand below.`,
          );
        } else if (message.includes('Failed to fetch')) {
          setError(
            "Couldn't reach Google Fit. The request was blocked by the browser or the network failed. You can log steps by hand below.",
          );
        } else {
          setError(message);
        }
      }
    },
    [setSteps, setLastSynced],
  );

  const ensureTokenClient = useCallback(async () => {
    await loadGsi();
    if (!window.google?.accounts?.oauth2) throw new Error('Google Identity Services unavailable');
    if (!tokenClientRef.current) {
      tokenClientRef.current = window.google.accounts.oauth2.initTokenClient({
        client_id: GOOGLE_CLIENT_ID,
        scope: FIT_SCOPE,
        callback: (res) => {
          clearTokenTimer();
          if (res.error || !res.access_token) {
            if (silentRef.current) {
              setStatus('idle');
              return;
            }
            setStatus('error');
            setError('Google Fit access was not granted.');
            return;
          }
          setConnected(true);
          void sync(res.access_token);
        },
        // Fires when the Google pop-up is blocked or closed. Without this the
        // callback above never runs and the tile stays on "Syncing…" for good.
        error_callback: (err) => {
          clearTokenTimer();
          if (silentRef.current) {
            setStatus('idle');
            return;
          }
          setStatus('error');
          setError(
            err.type === 'popup_failed_to_open'
              ? 'Your browser blocked the Google pop-up. Tap Sync now again and allow pop-ups.'
              : err.type === 'popup_closed'
                ? 'The Google window was closed before finishing. Tap Sync now to try again.'
                : 'Google Fit sign-in failed. Tap Sync now to try again.',
          );
        },
      });
    }
    return tokenClientRef.current;
  }, [setConnected, sync, clearTokenTimer]);

  const connect = useCallback(async () => {
    silentRef.current = false;
    setStatus('connecting');
    setError(null);
    armTokenTimer();
    try {
      const client = await ensureTokenClient();
      client.requestAccessToken({ prompt: 'consent' });
    } catch {
      clearTokenTimer();
      setStatus('error');
      setError("Couldn't load Google Sign-In — check your connection and try again.");
    }
  }, [ensureTokenClient, armTokenTimer, clearTokenTimer]);

  const refresh = useCallback(
    async (silent = false) => {
      silentRef.current = silent;
      setStatus('connecting');
      setError(null);
      armTokenTimer();
      try {
        const client = await ensureTokenClient();
        // Silent re-auth: the browser already trusts this origin+scope from a
        // prior consent, so this usually returns a token with no UI at all.
        client.requestAccessToken({ prompt: '' });
      } catch {
        clearTokenTimer();
        setStatus(silent ? 'idle' : 'error');
        setError(silent ? null : "Couldn't reach Google Fit — try syncing again.");
      }
    },
    [ensureTokenClient, armTokenTimer, clearTokenTimer],
  );

  const disconnect = useCallback(() => {
    setConnected(false);
    setSteps(0);
    setLastSynced(null);
    setStatus('idle');
    setError(null);
  }, [setConnected, setSteps, setLastSynced]);

  // On mount, if a previous session connected Google Fit, silently refresh
  // today's count (new token, no consent prompt) instead of showing stale data.
  useEffect(() => {
    if (connected) void refresh(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    connected,
    steps,
    lastSynced,
    status,
    error,
    connect,
    refresh,
    disconnect,
  };
}
