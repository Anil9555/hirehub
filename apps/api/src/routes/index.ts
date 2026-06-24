import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes.js";
import jobsRoutes from "../modules/jobs/jobs.routes.js";
import applicationsRoutes from "../modules/applications/applications.routes.js";
import companiesRoutes from "../modules/companies/companies.routes.js";
import candidatesRoutes from "../modules/candidates/candidates.routes.js";
import interviewsRoutes from "../modules/interviews/interviews.routes.js";
import aiRoutes from "../modules/ai/ai.routes.js";
import adminRoutes from "../modules/admin/admin.routes.js";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({ success: true, message: "HireHub AI API is running" });
});

router.use("/auth", authRoutes);
router.use("/jobs", jobsRoutes);
router.use("/applications", applicationsRoutes);
router.use("/companies", companiesRoutes);
router.use("/candidates", candidatesRoutes);
router.use("/interviews", interviewsRoutes);
router.use("/ai", aiRoutes);
router.use("/admin", adminRoutes);

export default router;
