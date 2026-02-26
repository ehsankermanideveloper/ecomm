// This file configures the initialization of Sentry on the client.
// The added config here will be used whenever a users loads a page in their browser.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

Sentry.init({
  dsn,

  // Disable Sentry when DSN is not set (e.g. missing in .env) to avoid any overhead
  enabled: !!dsn,

  // Add optional integrations for additional features (only when enabled)
  integrations: dsn ? [Sentry.replayIntegration()] : [],

  // Lower sample rate to reduce overhead on every request (was 1 = 100%)
  tracesSampleRate: 0.1,

  // Enable logs to be sent to Sentry
  enableLogs: true,

  // Lower replay rates to reduce client-side load
  replaysSessionSampleRate: 0.01,
  replaysOnErrorSampleRate: 0.5,

  // Enable sending user PII (Personally Identifiable Information)
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/configuration/options/#sendDefaultPii
  sendDefaultPii: true,
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
