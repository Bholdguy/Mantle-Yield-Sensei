/**
 * Shared pino logger instance.
 *
 * Uses pino-pretty with colour output in development for readability, and
 * plain JSON in production for structured log ingestion. Sensitive HTTP
 * headers (auth tokens, cookies) are automatically redacted from all output.
 */
import pino from "pino";

const isProduction = process.env.NODE_ENV === "production";

export const logger = pino({
  level: process.env.LOG_LEVEL ?? "info",
  // Redact headers that may carry credentials before they reach any log sink
  redact: [
    "req.headers.authorization",
    "req.headers.cookie",
    "res.headers['set-cookie']",
  ],
  ...(isProduction
    ? {}
    : {
        transport: {
          target: "pino-pretty",
          options: { colorize: true },
        },
      }),
});
