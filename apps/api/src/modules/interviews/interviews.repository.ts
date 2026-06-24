import type { Interview } from "@prisma/client";
import { prisma } from "../../config/database.js";

export class InterviewsRepository {
  async findById(id: string): Promise<Interview | null> {
    return prisma.interview.findUnique({ where: { id } });
  }

  async findByCandidateId(userId: string) {
    return prisma.interview.findMany({
      where: { application: { userId } },
      include: { application: { include: { job: { include: { company: true } } } } },
      orderBy: { scheduledDate: "asc" },
    });
  }

  async findByRecruiterId(userId: string) {
    return prisma.interview.findMany({
      where: { application: { job: { company: { createdById: userId } } } },
      include: { application: { include: { job: { include: { company: true } } } } },
      orderBy: { scheduledDate: "asc" },
    });
  }

  async create(data: {
    applicationId: string;
    scheduledDate: Date;
    meetingLink?: string;
  }) {
    return prisma.interview.create({ data });
  }

  async update(id: string, data: Partial<Interview>) {
    return prisma.interview.update({ where: { id }, data });
  }
}
