export interface ResumeAnalysisResult {
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
  suggestions: string[];
  summary: string;
}

export interface InterviewPrepResult {
  questions: string[];
  tips: string[];
  focusAreas: string[];
}

export interface JobRecommendation {
  jobId: string;
  matchScore: number;
  reasons: string[];
}

export interface IAiService {
  analyzeResume(resumeText: string, jobDescription: string): Promise<ResumeAnalysisResult>;
  generateInterviewPrep(jobTitle: string, skills: string[]): Promise<InterviewPrepResult>;
  recommendJobs(candidateSkills: string[], jobIds: string[]): Promise<JobRecommendation[]>;
}
