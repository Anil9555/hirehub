import { Router } from "express";
import { authenticate, authorize } from "../../shared/middleware/auth.middleware.js";
import { Role } from "@prisma/client";
import { asyncHandler } from "../../shared/middleware/asyncHandler.js";
import { sendSuccess } from "../../shared/utils/response.util.js";
import { jobsService } from "./jobs.service.js";

const router = Router();

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const jobs = await jobsService.listOpenJobs({
      query: req.query.q as string | undefined,
      location: req.query.location as string | undefined,
      jobType: req.query.jobType as string | undefined,
      companyId: req.query.companyId as string | undefined,
    });
    sendSuccess(res, jobs);
  }),
);

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const job = await jobsService.getJobById(req.params.id);
    sendSuccess(res, job);
  }),
);

router.post(
  "/",
  authenticate,
  authorize(Role.RECRUITER, Role.ADMIN),
  asyncHandler(async (req, res) => {
    const {
      title,
      description,
      requiredSkills = [],
      salary,
      location,
      jobType,
      status,
      companyId,
    } = req.body as {
      title: string;
      description: string;
      requiredSkills?: string[];
      salary?: string;
      location?: string;
      jobType?: string;
      status?: string;
      companyId: string;
    };

    const job = await jobsService.createJob({
      title,
      description,
      requiredSkills,
      salary,
      location,
      jobType,
      status,
      companyId,
      userId: req.user!.sub,
      userRole: req.user!.role,
    });

    sendSuccess(res, job, "Job created", 201);
  }),
);

router.put(
  "/:id",
  authenticate,
  authorize(Role.RECRUITER, Role.ADMIN),
  asyncHandler(async (req, res) => {
    const {
      title,
      description,
      requiredSkills,
      salary,
      location,
      jobType,
      status,
    } = req.body as {
      title?: string;
      description?: string;
      requiredSkills?: string[];
      salary?: string;
      location?: string;
      jobType?: string;
      status?: string;
    };

    const job = await jobsService.updateJob({
      id: req.params.id,
      title,
      description,
      requiredSkills,
      salary,
      location,
      jobType,
      status,
      userId: req.user!.sub,
      userRole: req.user!.role,
    });

    sendSuccess(res, job, "Job updated");
  }),
);

router.delete(
  "/:id",
  authenticate,
  authorize(Role.RECRUITER, Role.ADMIN),
  asyncHandler(async (req, res) => {
    await jobsService.deleteJob(req.params.id, req.user!.sub, req.user!.role);
    sendSuccess(res, null, "Job deleted");
  }),
);

export default router;
