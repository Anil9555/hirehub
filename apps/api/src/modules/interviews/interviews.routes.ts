import { Router } from "express";
import { authenticate, authorize } from "../../shared/middleware/auth.middleware.js";
import { Role } from "@prisma/client";
import { asyncHandler } from "../../shared/middleware/asyncHandler.js";
import { sendSuccess } from "../../shared/utils/response.util.js";
import { interviewsService } from "./interviews.service.js";
import { scheduleInterviewDto, updateInterviewDto } from "./interviews.dto.js";
import { validate } from "../../shared/middleware/validate.middleware.js";

const router = Router();

router.use(authenticate);

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const interviews = await interviewsService.listInterviews(req.user!.sub, req.user!.role);
    sendSuccess(res, interviews);
  }),
);

router.post(
  "/",
  authorize(Role.RECRUITER, Role.ADMIN),
  validate(scheduleInterviewDto),
  asyncHandler(async (req, res) => {
    const interview = await interviewsService.scheduleInterview(
      req.user!.sub,
      req.user!.role,
      req.body,
    );
    sendSuccess(res, interview, "Interview scheduled", 201);
  }),
);

router.put(
  "/:id",
  authorize(Role.RECRUITER, Role.ADMIN),
  validate(updateInterviewDto),
  asyncHandler(async (req, res) => {
    const interview = await interviewsService.updateInterview(
      req.user!.sub,
      req.user!.role,
      req.params.id,
      req.body,
    );
    sendSuccess(res, interview, "Interview updated");
  }),
);

export default router;
