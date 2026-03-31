/**
 * Server entry point.
 *
 * Reads the PORT environment variable, validates it, and starts the Express
 * server. PORT is injected by the Replit runtime and must be present —
 * the process exits immediately with a descriptive error if it is missing
 * or malformed.
 */
import app from "./app";
import { logger } from "./lib/logger";

const rawPort = process.env["PORT"];

if (!rawPort) {
  throw new Error(
    "PORT environment variable is required but was not provided.",
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

app.listen(port, (err) => {
  if (err) {
    logger.error({ err }, "Error listening on port");
    process.exit(1);
  }
  logger.info({ port }, "Server listening");
});
