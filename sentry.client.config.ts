import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  
  // Adjust this value in production, or use tracesSampler for greater control
  tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
  
  // Capture Replay for 10% of all sessions,
  // plus for 100% of sessions with an error
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,

  // Debug mode in development
  debug: process.env.NODE_ENV === 'development',

  environment: process.env.NODE_ENV,

  // Capture Console Logs
  integrations: [
    new Sentry.Replay({
      // Capture 100% of the replays, reduce in production!
      sessionSampleRate: 0.1,
      errorSampleRate: 1.0,
    }),
  ],

  // Performance Monitoring
  beforeSend(event, hint) {
    // Filter out some errors we don't care about
    if (event.exception) {
      const error = hint.originalException;
      if (error && error.message) {
        // Skip network errors
        if (error.message.includes('Network Error') || 
            error.message.includes('fetch')) {
          return null;
        }
      }
    }
    return event;
  },

  // Set sample rate for profiling - this is relative to tracesSampleRate
  profilesSampleRate: 1.0,
});
