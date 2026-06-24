import { Role } from "@prisma/client";
import { InterviewsRepository } from "./interviews.repository.js";
import { ScheduleInterviewInput, UpdateInterviewInput } from "./interviews.dto.js";
import { NotFoundError, ForbiddenError } from "../../shared/errors/AppError.js";
import { prisma } from "../../config/database.js";

export class InterviewsService {
  constructor(private readonly repo = new InterviewsRepository()) {}

  async listInterviews(userId: string, role: Role) {
    if (role === Role.CANDIDATE) {
      return this.repo.findByCandidateId(userId);
    }

    if (role === Role.RECRUITER) {
      return this.repo.findByRecruiterId(userId);
    }

    return prisma.interview.findMany({
      include: { application: { include: { job: { include: { company: true } } } } },
      orderBy: { scheduledDate: "asc" },
    });
  }

  async scheduleInterview(userId: string, role: Role, input: ScheduleInterviewInput) {
    const application = await prisma.application.findUnique({
      where: { id: input.applicationId },
      include: { job: { include: { company: true } } },
    });

    if (!application) {
      throw new NotFoundError("Application not found");
    }

    if (role === Role.RECRUITER && application.job.company.createdById !== userId) {
      throw new ForbiddenError("Not authorized to schedule interviews for this job");
    }

    return this.repo.create({
      applicationId: input.applicationId,
      scheduledDate: new Date(input.scheduledDate),
      meetingLink: input.meetingLink,
    });
  }

  async updateInterview(userId: string, role: Role, interviewId: string, input: UpdateInterviewInput) {
    const interview = await this.repo.findById(interviewId);
    if (!interview) {
      throw new NotFoundError("Interview not found");
    }

    const application = await prisma.application.findUnique({
      where: { id: interview.applicationId },
      include: { job: { include: { company: true } } },
    });

    if (!application) {
      throw new NotFoundError("Related application not found");
    }

    if (role === Role.RECRUITER && application.job.company.createdById !== userId) {
      throw new ForbiddenError("Not authorized to update this interview");
    }

    return this.repo.update(interviewId, {
      scheduledDate: input.scheduledDate ? new Date(input.scheduledDate) : undefined,
      meetingLink: input.meetingLink,
      status: input.status as any,
      feedback: input.feedback,
    });
  }
}

export const interviewsService = new InterviewsService();
