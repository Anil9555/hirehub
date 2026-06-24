import type { Company } from "@prisma/client";
import { prisma } from "../../config/database.js";

export class CompaniesRepository {
  async findById(id: string): Promise<Company | null> {
    return prisma.company.findUnique({ where: { id } });
  }

  async findByCreator(userId: string): Promise<Company[]> {
    return prisma.company.findMany({ where: { createdById: userId } });
  }

  async listAll(): Promise<Company[]> {
    return prisma.company.findMany({ orderBy: { createdAt: "desc" } });
  }

  async create(data: {
    name: string;
    description?: string;
    website?: string;
    logoUrl?: string;
    createdById: string;
  }): Promise<Company> {
    return prisma.company.create({ data });
  }

  async update(id: string, data: Partial<Company>) {
    return prisma.company.update({ where: { id }, data });
  }
}
