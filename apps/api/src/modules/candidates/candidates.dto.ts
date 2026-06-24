import { z } from "zod";

export const candidateProfileDto = z.object({
  skills: z.array(z.string()).optional(),
  experience: z.any().optional(),
  education: z.any().optional(),
  portfolioLinks: z.array(z.string().url()).optional(),
});

export const resumeUploadDto = z.object({
  resumeUrl: z.string().url(),
});

export const resumeAnalysisDto = z.object({
  jobDescription: z.string().min(10),
  resumeText: z.string().optional(),
});

export type CandidateProfileInput = z.infer<typeof candidateProfileDto>;
export type ResumeUploadInput = z.infer<typeof resumeUploadDto>;
export type ResumeAnalysisInput = z.infer<typeof resumeAnalysisDto>;
