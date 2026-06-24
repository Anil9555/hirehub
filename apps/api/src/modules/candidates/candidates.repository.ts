import type { CandidateProfile } from "@prisma/client";
import { prisma } from "../../config/database.js";

export class CandidatesRepository {
  async findByUserId(userId: string): Promise<CandidateProfile | null> {
    return prisma.candidateProfile.findUnique({ where: { userId } });
  }

  async updateProfile(userId: string, data: Partial<CandidateProfile>) {
    return prisma.candidateProfile.update({
      where: { userId },
      data,
    });
  }
}
