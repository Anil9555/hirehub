import { z } from "zod";

export const analyzeResumeParams = z.object({
  jobId: z.string().uuid().optional(),
});

export const interviewPrepSchema = z.object({
  jobTitle: z.string().min(2),
  skills: z.array(z.string()).optional(),
});

export const recommendationsSchema = z.object({
  userId: z.string().uuid().optional(),
});
