import type {
  IAiService,
  ResumeAnalysisResult,
  InterviewPrepResult,
  JobRecommendation,
} from "./ai.service.interface.js";
import { env } from "../../config/env.js";
import { AppError } from "../../shared/errors/AppError.js";
import { invokeAi } from "./ai.provider.js";

const AI_SYSTEM_PROMPT = `You are an expert career advisor. Respond using only valid JSON with the requested keys. Do not include any explanatory text outside of the JSON object.`;

function parseJsonResponse<T>(raw: string): T {
  const trimmed = raw.trim();

  try {
    return JSON.parse(trimmed);
  } catch {
    const start = trimmed.indexOf("{");
    const end = trimmed.lastIndexOf("}");

    if (start === -1 || end === -1) {
      throw new AppError(502, "AI provider returned invalid JSON");
    }

    try {
      return JSON.parse(trimmed.slice(start, end + 1));
    } catch {
      throw new AppError(502, "AI provider returned invalid JSON");
    }
  }
}

function buildMessages(userPrompt: string) {
  return [
    { role: "system", content: AI_SYSTEM_PROMPT },
    { role: "user", content: userPrompt },
  ];
}

async function analyzeResumeAi(
  resumeText: string,
  jobDescription: string,
): Promise<ResumeAnalysisResult> {
  const prompt = `Analyze the resume and job description. Return a JSON object with these keys:\n- score: number between 0 and 100\n- matchedSkills: array of skills found in both resume and job description\n- missingSkills: array of relevant required skills mentioned in the job description that are not in the resume\n- suggestions: array of concrete improvement suggestions for the candidate\n- summary: concise high-level summary of fit\n\nResume:\n${resumeText}\n\nJob Description:\n${jobDescription}`;

  const response = await invokeAi(buildMessages(prompt));
  return parseJsonResponse<ResumeAnalysisResult>(response);
}

async function generateInterviewPrepAi(
  jobTitle: string,
  skills: string[],
): Promise<InterviewPrepResult> {
  const prompt = `Create interview preparation guidance for the role titled \"${jobTitle}\". Return JSON with keys:\n- questions: array of interview questions tailored to the job title and skills\n- tips: array of practical interview tips\n- focusAreas: array of the top 3 strengths or skill areas the candidate should emphasize\n\nSkills: ${skills.join(", ")}`;

  const response = await invokeAi(buildMessages(prompt));
  return parseJsonResponse<InterviewPrepResult>(response);
}

export class AiService implements IAiService {
  async analyzeResume(
    resumeText: string,
    jobDescription: string,
  ): Promise<ResumeAnalysisResult> {
    if (!env.OPENAI_API_KEY && !env.ANTHROPIC_API_KEY) {
      return new MockAiService().analyzeResume(resumeText, jobDescription);
    }

    return analyzeResumeAi(resumeText, jobDescription);
  }

  async generateInterviewPrep(
    jobTitle: string,
    skills: string[],
  ): Promise<InterviewPrepResult> {
    if (!env.OPENAI_API_KEY && !env.ANTHROPIC_API_KEY) {
      return new MockAiService().generateInterviewPrep(jobTitle, skills);
    }

    return generateInterviewPrepAi(jobTitle, skills);
  }

  async recommendJobs(
    _candidateSkills: string[],
    jobIds: string[],
  ): Promise<JobRecommendation[]> {
    return jobIds.map((jobId) => ({
      jobId,
      matchScore: 0,
      reasons: [
        "Insufficient job metadata available. Provide job descriptions to enable AI-based recommendations.",
      ],
    }));
  }
}

export class MockAiService implements IAiService {
  async analyzeResume(
    _resumeText: string,
    _jobDescription: string,
  ): Promise<ResumeAnalysisResult> {
    return {
      score: 0,
      matchedSkills: [],
      missingSkills: [],
      suggestions: ["Configure OPENAI_API_KEY or ANTHROPIC_API_KEY to enable AI analysis"],
      summary: "AI analysis unavailable — configure AI_PROVIDER and API key",
    };
  }

  async generateInterviewPrep(
    jobTitle: string,
    skills: string[],
  ): Promise<InterviewPrepResult> {
    return {
      questions: [`Tell me about your experience with ${jobTitle}.`],
      tips: ["Research the company", "Use the STAR method for answers"],
      focusAreas: skills.slice(0, 3),
    };
  }

  async recommendJobs(
    _candidateSkills: string[],
    jobIds: string[],
  ): Promise<JobRecommendation[]> {
    return jobIds.map((jobId) => ({
      jobId,
      matchScore: 0,
      reasons: ["Configure AI provider for personalized recommendations"],
    }));
  }
}

export const aiService: IAiService =
  env.AI_PROVIDER === "anthropic" && env.ANTHROPIC_API_KEY
    ? new AiService()
    : env.OPENAI_API_KEY
    ? new AiService()
    : new MockAiService();
