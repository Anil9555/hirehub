import type { Application, ApplicationStatus, Job } from "@prisma/client";
import { prisma } from "../../config/database.js";

export class ApplicationsRepository {
  async findByUserId(userId: string): Promise<Array<Application & { job: Job & { company: { id: string; name: string } } }>> {
    return prisma.application.findMany({
      where: { userId },
      include: { job: { include: { company: { select: { id: true, name: true } } } } },
      orderBy: { appliedAt: "desc" },
    });
  }

  async findByJobId(jobId: string) {
    return prisma.application.findMany({
      where: { jobId },
      include: { job: { include: { company: { select: { id: true, name: true } } } } },
      orderBy: { appliedAt: "desc" },
    });
  }

  async findById(id: string): Promise<(Application & { job: Job & { company: { id: string; name: string } } }) | null> {
    return prisma.application.findUnique({
      where: { id },
      include: { job: { include: { company: { select: { id: true, name: true } } } } },
    });
  }

  async findByIdAndUser(id: string, userId: string) {
    return prisma.application.findFirst({
      where: { id, userId },
      include: { job: { include: { company: { select: { id: true, name: true } } } } },
    });
  }

  async findByUserAndJob(userId: string, jobId: string): Promise<Application | null> {
    return prisma.application.findUnique({ where: { userId_jobId: { userId, jobId } } });
  }

  async findJobById(jobId: string): Promise<(Job & { company: { createdById: string } }) | null> {
    return prisma.job.findUnique({
      where: { id: jobId },
      include: { company: { select: { createdById: true } } },
    });
  }

  async create(data: {
    userId: string;
    jobId: string;
    status?: ApplicationStatus;
  }): Promise<Application & { job: Job & { company: { id: string; name: string } } }> {
    return prisma.application.create({
      data,
      include: { job: { include: { company: { select: { id: true, name: true } } } } },
    });
  }

  async updateStatus(id: string, status: ApplicationStatus) {
    return prisma.application.update({
      where: { id },
      data: { status },
      include: { job: { include: { company: { select: { id: true, name: true } } } } },
    });
  }
}
