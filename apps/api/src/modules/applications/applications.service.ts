import { ApplicationStatus, Role } from "@prisma/client";
import { ApplicationsRepository } from "./applications.repository.js";
import { ConflictError, NotFoundError, ForbiddenError } from "../../shared/errors/AppError.js";
import { prisma } from "../../config/database.js";

export class ApplicationsService {
  constructor(private readonly repo = new ApplicationsRepository()) {}

  async listUserApplications(userId: string) {
    return this.repo.findByUserId(userId);
  }

  async listApplicationsForJob(userId: string, role: Role, jobId: string) {
    const job = await this.repo.findJobById(jobId);
    if (!job) {
      throw new NotFoundError("Job not found");
    }

    if (role === Role.RECRUITER && job.company.createdById !== userId) {
      throw new ForbiddenError("Not authorized to view applications for this job");
    }

    return this.repo.findByJobId(jobId);
  }

  async getApplicationById(userId: string, role: Role, applicationId: string) {
    const application = await this.repo.findById(applicationId);
    if (!application) {
      throw new NotFoundError("Application not found");
    }

    if (role === Role.CANDIDATE && application.userId !== userId) {
      throw new ForbiddenError("Not authorized to view this application");
    }

    if (role === Role.RECRUITER && application.job.company.createdById !== userId) {
      throw new ForbiddenError("Not authorized to view this application");
    }

    return application;
  }

  async applyToJob(userId: string, jobId: string) {
    const existing = await this.repo.findByUserAndJob(userId, jobId);
    if (existing) {
      throw new ConflictError("You have already applied to this job");
    }

    const job = await this.repo.findJobById(jobId);
    if (!job) {
      throw new NotFoundError("Job not found");
    }

    if (job.status !== ApplicationStatus.OPEN) {
      throw new ConflictError("Job must be open to apply");
    }

    return this.repo.create({
      userId,
      jobId,
      status: ApplicationStatus.APPLIED,
    });
  }

  async updateApplicationStatus(userId: string, role: Role, applicationId: string, status: ApplicationStatus) {
    const application = await this.repo.findById(applicationId);
    if (!application) {
      throw new NotFoundError("Application not found");
    }

    if (role === Role.RECRUITER && application.job.company.createdById !== userId) {
      throw new ForbiddenError("Not authorized to update this application");
    }

    return this.repo.updateStatus(applicationId, status);
  }
}

export const applicationsService = new ApplicationsService();
