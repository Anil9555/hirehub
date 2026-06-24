import { prisma } from "../../config/database.js";

export class AdminService {
  async listUsers() {
    return prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        emailVerified: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { createdAt: "desc" },
    });
  }

  async listCompanies() {
    return prisma.company.findMany({ orderBy: { createdAt: "desc" } });
  }

  async listJobs() {
    return prisma.job.findMany({ orderBy: { createdAt: "desc" } });
  }

  async deleteUser(id: string) {
    await prisma.user.delete({ where: { id } });
  }

  async deleteCompany(id: string) {
    await prisma.company.delete({ where: { id } });
  }

  async deleteJob(id: string) {
    await prisma.job.delete({ where: { id } });
  }
}

export const adminService = new AdminService();
