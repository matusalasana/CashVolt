import express from "express";
import rateLimit from "express-rate-limit";
import { protect } from "../../middleware/auth.middleware.js";
import {
  categoryRequestSchema,
  chatRequestSchema,
  periodQuerySchema,
} from "./ai.schemas.js";
import {
  getBudgetRecommendationsController,
  getInsights,
  getSavingsPredictionsController,
  postCategorySuggestion,
  postChat,
} from "./ai.controller.js";

const router = express.Router();

const aiRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => String(req.user.userId),
  handler: (_req, res) =>
    res.status(429).json({
      message: "AI request limit reached. Try again later.",
      code: "AI_RATE_LIMITED",
    }),
});

const validate = (schema, source, target) => (req, res, next) => {
  const parsed = schema.safeParse(req[source]);
  if (!parsed.success) {
    return res.status(400).json({
      message: "Invalid AI request.",
      code: "INVALID_REQUEST",
      errors: parsed.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  req[target] = parsed.data;
  return next();
};

router.use(protect);
router.use(aiRateLimit);

router.get("/insights", getInsights);
router.post("/chat", validate(chatRequestSchema, "body", "validatedBody"), postChat);
router.get(
  "/recommendations/budgets",
  validate(periodQuerySchema, "query", "validatedQuery"),
  getBudgetRecommendationsController,
);
router.get("/recommendations/savings", getSavingsPredictionsController);
router.post(
  "/categorize",
  validate(categoryRequestSchema, "body", "validatedBody"),
  postCategorySuggestion,
);

export default router;
