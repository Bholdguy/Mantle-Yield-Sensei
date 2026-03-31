/**
 * Express application factory.
 *
 * Configures middleware (structured logging via pino-http, CORS, JSON body
 * parsing) and mounts all API routes under the /api prefix. Kept separate
 * from the server entry point so the app instance can be tested in isolation.
 */
import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";

const app: Express = express();

// Structured request/response logging — strips query strings and sensitive headers
app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0], // omit query params from logs
        };
      },
      res(res) {
        return { statusCode: res.statusCode };
      },
    },
  }),
);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// All routes live under /api — keeps the root path free for the SPA
app.use("/api", router);

export default app;
