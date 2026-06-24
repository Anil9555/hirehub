import { Router } from "express";
import multer from "multer";
import { authenticate } from "../../shared/middleware/auth.middleware.js";
import { sendSuccess } from "../../shared/utils/response.util.js";
import { aiService } from "./ai.service.js";
import { resumeService } from "./resume.service.js";
import { prisma } from "../../config/database.js";
import { validate } from "../../shared/middleware/validate.middleware.js";
import { analyzeResumeParams, interviewPrepSchema, recommendationsSchema } from "./ai.validators.js";

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (_req, file, cb) => {
    const allowed = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/msword"];
    cb(null, allowed.includes(file.mimetype));
  },
});

router.post("/resume/upload", authenticate, upload.single("file"), async (req, res) => {
  if (!req.file) return sendSuccess(res, null, "No file uploaded", 400);
  const resume = await resumeService.saveAndParse(req.user!.sub, req.file);
  sendSuccess(res, resume, "Resume uploaded and parsed", 201);
});

router.post(
  "/resume/:id/analyze",
  authenticate,
  validate(analyzeResumeParams, "query"),
  async (req, res) => {
    const { id } = req.params;
    const { jobId } = req.query as { jobId?: string };

    if (!jobId) return sendSuccess(res, null, "jobId is required", 400);

    const result = await resumeService.analyzeResumeForJob(id, jobId);
    sendSuccess(res, result);
  },
);

router.post(
  "/interview/prep",
  authenticate,
  validate(interviewPrepSchema),
  async (req, res) => {
    const { jobTitle, skills } = req.body as { jobTitle: string; skills: string[] };
    const result = await aiService.generateInterviewPrep(jobTitle, skills ?? []);
    sendSuccess(res, result);
  },
);

router.post("/interview/session", authenticate, async (req, res) => {
  const { jobId, questions, answers } = req.body as { jobId?: string; questions: any; answers?: any };

  const session = await prisma.aIInterview.create({
    data: {
      userId: req.user!.sub,
      jobId: jobId ?? undefined,
      questions: questions,
      answers: answers ?? undefined,
    },
  });

  sendSuccess(res, session, "Interview session saved", 201);
});

router.post(
  "/recommendations/generate",
  authenticate,
  validate(recommendationsSchema),
  async (req, res) => {
    const { userId } = req.body as { userId?: string };
    const uid = userId ?? req.user!.sub;

  // collect candidate skills and recent job IDs
  const profile = await prisma.candidateProfile.findUnique({ where: { userId: uid } });
  const applications = await prisma.application.findMany({ where: { userId: uid } });
  const jobIds = applications.map((a) => a.jobId);

  const recommendations = await aiService.recommendJobs(profile?.skills ?? [], jobIds);

  // persist recommendations
  const created = await Promise.all(
    recommendations.map((r) =>
      prisma.jobRecommendation.create({
        data: { userId: uid, jobId: r.jobId, score: r.matchScore ?? 0, reason: JSON.stringify(r.reasons ?? []) },
      }),
    ),
  );

  sendSuccess(res, created);
});

export default router;
