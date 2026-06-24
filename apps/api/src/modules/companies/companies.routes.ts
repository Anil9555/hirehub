import { Router } from "express";
import { authenticate, authorize } from "../../shared/middleware/auth.middleware.js";
import { Role } from "@prisma/client";
import { asyncHandler } from "../../shared/middleware/asyncHandler.js";
import { sendSuccess } from "../../shared/utils/response.util.js";
import { companiesService } from "./companies.service.js";
import { companyDto } from "./companies.dto.js";
import { validate } from "../../shared/middleware/validate.middleware.js";

const router = Router();

router.use(authenticate);

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const companies = await companiesService.listCompanies(req.user!.sub, req.user!.role);
    sendSuccess(res, companies);
  }),
);

router.post(
  "/",
  authorize(Role.RECRUITER, Role.ADMIN),
  validate(companyDto),
  asyncHandler(async (req, res) => {
    const company = await companiesService.createCompany(req.user!.sub, req.body);
    sendSuccess(res, company, "Company created", 201);
  }),
);

router.put(
  "/:id",
  authorize(Role.RECRUITER, Role.ADMIN),
  validate(companyDto),
  asyncHandler(async (req, res) => {
    const company = await companiesService.updateCompany(
      req.user!.sub,
      req.user!.role,
      req.params.id,
      req.body,
    );
    sendSuccess(res, company, "Company updated");
  }),
);

export default router;
