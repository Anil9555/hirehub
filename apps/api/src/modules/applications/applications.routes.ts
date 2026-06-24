import { Router } from "express";
import { authenticate, authorize } from "../../shared/middleware/auth.middleware.js";
import { Role } from "@prisma/client";
import { asyncHandler } from "../../shared/middleware/asyncHandler.js";
import { sendSuccess } from "../../shared/utils/response.util.js";
import { applicationsService } from "./applications.service.js";

const router = Router();

router.use(authenticate);

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const applications = await applicationsService.listUserApplications(req.user!.sub);
    sendSuccess(res, applications);
  }),
);

router.get(
  "/job/:jobId",
  authorize(Role.RECRUITER, Role.ADMIN),
  asyncHandler(async (req, res) => {
    const applications = await applicationsService.listApplicationsForJob(
      req.user!.sub,
      req.user!.role,
      req.params.jobId,
    );
    sendSuccess(res, applications);
  }),
);

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const application = await applicationsService.getApplicationById(
      req.user!.sub,
      req.user!.role,
      req.params.id,
    );
    sendSuccess(res, application);
  }),
);

router.post(
  "/",
  authorize(Role.CANDIDATE),
  asyncHandler(async (req, res) => {
    const { jobId } = req.body as { jobId: string };
    const application = await applicationsService.applyToJob(req.user!.sub, jobId);
    sendSuccess(res, application, "Application submitted", 201);
  }),
);

router.put(
  "/:id/status",
  authorize(Role.RECRUITER, Role.ADMIN),
  asyncHandler(async (req, res) => {
    const { status } = req.body as { status: string };
    const application = await applicationsService.updateApplicationStatus(
      req.user!.sub,
      req.user!.role,
      req.params.id,
      status as any,
    );
    sendSuccess(res, application, "Application status updated");
  }),
);

export default router;
