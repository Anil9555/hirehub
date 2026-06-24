import type { Company, Job, JobStatus, JobType } from "@prisma/client";
import { prisma } from "../../config/database.js";

export class JobsRepository {
  async findAllOpen(filter?: {
    query?: string;
    location?: string;
    jobType?: JobType;
    companyId?: string;
  }): Promise<Array<Job & { company: Company }>> {
    const where: any = { status: JobStatus.OPEN };

    if (filter?.query) {
      where.OR = [
        { title: { contains: filter.query, mode: "insensitive" } },
        { description: { contains: filter.query, mode: "insensitive" } },
      ];
    }

    if (filter?.location) {
      where.location = { contains: filter.location, mode: "insensitive" };
    }

    if (filter?.jobType) {
      where.jobType = filter.jobType;
    }

    if (filter?.companyId) {
      where.companyId = filter.companyId;
    }

    return prisma.job.findMany({
      where,
      include: { company: true },
      orderBy: { createdAt: "desc" },
    });
  }

  async findById(id: string): Promise<(Job & { company: Company }) | null> {
    return prisma.job.findUnique({
      where: { id },
      include: { company: true },
    });
  }

  async findByCompanyId(companyId: string): Promise<Company | null> {
    return prisma.company.findUnique({ where: { id: companyId } });
  }

  async create(data: {
    title: string;
    description: string;
    requiredSkills: string[];
    salary?: string;
    location?: string;
    jobType: JobType;
    status: JobStatus;
    companyId: string;
  }): Promise<Job & { company: Company }> {
    return prisma.job.create({
      data,
      include: { company: true },
    });
  }

  async update(
    id: string,
    data: Partial<{
      title: string;
      description: string;
      requiredSkills: string[];
      salary?: string;
      location?: string;
      jobType: JobType;
      status: JobStatus;
    }>,
  ): Promise<Job & { company: Company }> {
    return prisma.job.update({
      where: { id },
      data,
      include: { company: true },
    });
  }

  async delete(id: string): Promise<void> {
    await prisma.job.delete({ where: { id } });
  }
}
