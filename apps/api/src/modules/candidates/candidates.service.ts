import { CandidatesRepository } from "./candidates.repository.js";
import { aiService } from "../ai/ai.service.js";
import type {
  CandidateProfileInput,
  ResumeUploadInput,
  ResumeAnalysisInput,
} from "./candidates.dto.js";
import { NotFoundError } from "../../shared/errors/AppError.js";

export class CandidatesService {
  constructor(private readonly repo = new CandidatesRepository()) {}

  async getProfile(userId: string) {
    const profile = await this.repo.findByUserId(userId);
    if (!profile) {
      throw new NotFoundError("Candidate profile not found");
    }
    return profile;
  }

  async updateProfile(userId: string, input: CandidateProfileInput) {
    const profile = await this.repo.findByUserId(userId);
    if (!profile) {
      throw new NotFoundError("Candidate profile not found");
    }

    return this.repo.updateProfile(userId, {
      skills: input.skills ?? profile.skills,
      experience: input.experience ?? profile.experience,
      education: input.education ?? profile.education,
      portfolioLinks: input.portfolioLinks ?? profile.portfolioLinks,
    });
  }

  async updateResumeUrl(userId: string, input: ResumeUploadInput) {
    const profile = await this.repo.findByUserId(userId);
    if (!profile) {
      throw new NotFoundError("Candidate profile not found");
    }

    return this.repo.updateProfile(userId, {
      resumeUrl: input.resumeUrl,
    });
  }

  async analyzeResume(userId: string, input: ResumeAnalysisInput) {
    const profile = await this.repo.findByUserId(userId);
    if (!profile) {
      throw new NotFoundError("Candidate profile not found");
    }

    const resumeText = input.resumeText ?? "";
    if (!resumeText) {
      return {
        score: 0,
        matchedSkills: profile.skills,
        missingSkills: [],
        suggestions: [
          "Upload your resume content or provide resume text to receive an ATS analysis.",
        ],
        summary: "Resume analysis requires resume text when a file URL is not available.",
      };
    }

    return aiService.analyzeResume(resumeText, input.jobDescription);
  }
}

export const candidatesService = new CandidatesService();
