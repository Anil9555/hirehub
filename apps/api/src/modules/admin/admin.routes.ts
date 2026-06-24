import { Router } from "express";
import { authorize } from "../../shared/middleware/auth.middleware.js";
import { Role } from "@prisma/client";
import { asyncHandler } from "../../shared/middleware/asyncHandler.js";
import { sendSuccess } from "../../shared/utils/response.util.js";
import { adminService } from "./admin.service.js";

const router = Router();

router.use(authorize(Role.ADMIN));

router.get(
  "/users",
  asyncHandler(async (_req, res) => {
    const users = await adminService.listUsers();
    sendSuccess(res, users);
  }),
);

router.get(
  "/companies",
  asyncHandler(async (_req, res) => {
    const companies = await adminService.listCompanies();
    sendSuccess(res, companies);
  }),
);

router.get(
  "/jobs",
  asyncHandler(async (_req, res) => {
    const jobs = await adminService.listJobs();
    sendSuccess(res, jobs);
  }),
);

router.delete(
  "/users/:id",
  asyncHandler(async (req, res) => {
    await adminService.deleteUser(req.params.id);
    sendSuccess(res, null, "User deleted");
  }),
);

router.delete(
  "/companies/:id",
  asyncHandler(async (req, res) => {
    await adminService.deleteCompany(req.params.id);
    sendSuccess(res, null, "Company deleted");
  }),
);

router.delete(
  "/jobs/:id",
  asyncHandler(async (req, res) => {
    await adminService.deleteJob(req.params.id);
    sendSuccess(res, null, "Job deleted");
  }),
);

export default router;
