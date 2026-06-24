import { Role, JobStatus, JobType } from "@prisma/client";
import { JobsRepository } from "./jobs.repository.js";
import { ConflictError, ForbiddenError, NotFoundError } from "../../shared/errors/AppError.js";

export class JobsService {
  constructor(private readonly repo = new JobsRepository()) {}

  async listOpenJobs(filters: {
    query?: string;
    location?: string;
    jobType?: string;
    companyId?: string;
  }) {
    return this.repo.findAllOpen({
      query: filters.query,
      location: filters.location,
      jobType: filters.jobType as JobType | undefined,
      companyId: filters.companyId,
    });
  }

  async getJobById(id: string) {
    const job = await this.repo.findById(id);
    if (!job) {
      throw new NotFoundError("Job not found");
    }
    return job;
  }

  async createJob(input: {
    title: string;
    description: string;
    requiredSkills: string[];
    salary?: string;
    location?: string;
    jobType?: JobType;
    status?: JobStatus;
    companyId: string;
    userId: string;
    userRole: Role;
  }) {
    const company = await this.repo.findByCompanyId(input.companyId);
    if (!company) {
      throw new NotFoundError("Company not found");
    }

    if (input.userRole === Role.RECRUITER && company.createdById !== input.userId) {
      throw new ForbiddenError("Not authorized to create jobs for this company");
    }

    return this.repo.create({
      title: input.title,
      description: input.description,
      requiredSkills: input.requiredSkills,
      salary: input.salary,
      location: input.location,
      jobType: input.jobType ?? JobType.FULL_TIME,
      status: input.status ?? JobStatus.DRAFT,
      companyId: input.companyId,
    });
  }

  async updateJob(input: {
    id: string;
    title?: string;
    description?: string;
    requiredSkills?: string[];
    salary?: string;
    location?: string;
    jobType?: JobType;
    status?: JobStatus;
    userId: string;
    userRole: Role;
  }) {
    const job = await this.repo.findById(input.id);
    if (!job) {
      throw new NotFoundError("Job not found");
    }

    if (input.userRole === Role.RECRUITER && job.company.createdById !== input.userId) {
      throw new ForbiddenError("Not authorized to update this job");
    }

    return this.repo.update(input.id, {
      title: input.title,
      description: input.description,
      requiredSkills: input.requiredSkills,
      salary: input.salary,
      location: input.location,
      jobType: input.jobType,
      status: input.status,
    });
  }

  async deleteJob(id: string, userId: string, userRole: Role) {
    const job = await this.repo.findById(id);
    if (!job) {
      throw new NotFoundError("Job not found");
    }

    if (userRole === Role.RECRUITER && job.company.createdById !== userId) {
      throw new ForbiddenError("Not authorized to delete this job");
    }

    await this.repo.delete(id);
  }
}

export const jobsService = new JobsService();
