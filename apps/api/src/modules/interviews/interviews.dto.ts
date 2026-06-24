import { z } from "zod";

export const scheduleInterviewDto = z.object({
  applicationId: z.string().min(1),
  scheduledDate: z.string().min(1),
  meetingLink: z.string().url().optional(),
});

export const updateInterviewDto = z.object({
  scheduledDate: z.string().optional(),
  meetingLink: z.string().url().optional(),
  status: z.string().optional(),
  feedback: z.string().optional(),
});

export type ScheduleInterviewInput = z.infer<typeof scheduleInterviewDto>;
export type UpdateInterviewInput = z.infer<typeof updateInterviewDto>;
