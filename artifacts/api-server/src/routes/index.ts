/**
 * Root API router.
 * Aggregates all sub-routers so app.ts has a single mount point.
 */
import { Router, type IRouter } from "express";
import healthRouter from "./health";
import aiRouter from "./ai";
import marketRouter from "./market";

const router: IRouter = Router();

router.use(healthRouter);
router.use(aiRouter);
router.use(marketRouter);

export default router;
