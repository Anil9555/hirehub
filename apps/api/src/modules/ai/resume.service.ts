import fs from "fs";
import path from "path";
import pdf from "pdf-parse";
import mammoth from "mammoth";
import { prisma } from "../../config/database.js";
import { localStorageService } from "../../shared/services/storage/localStorage.service.js";
import { aiService } from "./ai.service.js";
import { cacheSet, cacheGet } from "../../config/redis.js";
import { AppError } from "../../shared/errors/AppError.js";

function extractTextFromPdf(buffer: Buffer) {
  return pdf(buffer).then((r) => r.text);
}

async function extractTextFromDocx(buffer: Buffer) {
  const result = await mammoth.extractRawText({ buffer });
  return result.value;
}

export class ResumeService {
  async saveAndParse(userId: string, file: Express.Multer.File) {
    const folder = "resumes";

    // store file
    const upload = await localStorageService.uploadFile(file.buffer, folder, file.originalname);

    const ext = path.extname(file.originalname).toLowerCase();
    let content = "";

    if (ext === ".pdf") {
      content = await extractTextFromPdf(file.buffer);
    } else if (ext === ".docx" || ext === ".doc") {
      content = await extractTextFromDocx(file.buffer);
    } else {
      throw new AppError(400, "Unsupported file type");
    }

    const resume = await prisma.resume.create({
      data: {
        userId,
        fileName: file.originalname,
        fileUrl: upload.url,
        content,
        parsedAt: new Date(),
      },
    });

    return resume;
  }

  async analyzeResumeForJob(resumeId: string, jobId: string) {
    const cacheKey = `ats:${resumeId}:${jobId}`;
    const cached = await cacheGet(cacheKey);

    if (cached) return JSON.parse(cached);

    const resume = await prisma.resume.findUnique({ where: { id: resumeId } });
    const job = await prisma.job.findUnique({ where: { id: jobId } });

    if (!resume || !job) throw new AppError(404, "Resume or Job not found");

    const aiResult = await aiService.analyzeResume(resume.content ?? "", job.description);

    // simple numeric score fallback if AI gives none
    const score = Math.max(0, Math.min(100, Number(aiResult.score ?? 0)));

    const report = await prisma.aTSReport.create({
      data: {
        resumeId,
        jobId,
        score,
        missingSkills: aiResult.missingSkills ?? [],
        suggestions: aiResult.suggestions ? { suggestions: aiResult.suggestions } : undefined,
      },
    });

    const out = { ...aiResult, score, reportId: report.id };

    // cache result for 1 hour
    await cacheSet(cacheKey, JSON.stringify(out), 60 * 60);

    return out;
  }
}

export const resumeService = new ResumeService();
