import { Router } from "express";
import { authenticate, authorize } from "../../shared/middleware/auth.middleware.js";
import { Role } from "@prisma/client";
import { asyncHandler } from "../../shared/middleware/asyncHandler.js";
import { sendSuccess } from "../../shared/utils/response.util.js";
import { candidatesService } from "./candidates.service.js";
import {
  candidateProfileDto,
  resumeUploadDto,
  resumeAnalysisDto,
} from "./candidates.dto.js";
import { validate } from "../../shared/middleware/validate.middleware.js";

const router = Router();

router.use(authenticate);

router.get(
  "/me",
  authorize(Role.CANDIDATE),
  asyncHandler(async (req, res) => {
    const profile = await candidatesService.getProfile(req.user!.sub);
    sendSuccess(res, profile);
  }),
);

router.put(
  "/me",
  authorize(Role.CANDIDATE),
  validate(candidateProfileDto),
  asyncHandler(async (req, res) => {
    const profile = await candidatesService.updateProfile(req.user!.sub, req.body);
    sendSuccess(res, profile, "Profile updated");
  }),
);

router.post(
  "/me/resume",
  authorize(Role.CANDIDATE),
  validate(resumeUploadDto),
  asyncHandler(async (req, res) => {
    const profile = await candidatesService.updateResumeUrl(req.user!.sub, req.body);
    sendSuccess(res, profile, "Resume URL saved");
  }),
);

router.post(
  "/me/analysis",
  authorize(Role.CANDIDATE),
  validate(resumeAnalysisDto),
  asyncHandler(async (req, res) => {
    const analysis = await candidatesService.analyzeResume(req.user!.sub, req.body);
    sendSuccess(res, analysis);
  }),
);

export default router;
