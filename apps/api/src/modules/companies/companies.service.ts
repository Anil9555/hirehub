import { Role } from "@prisma/client";
import { CompaniesRepository } from "./companies.repository.js";
import { CompanyInput } from "./companies.dto.js";
import { ForbiddenError, NotFoundError } from "../../shared/errors/AppError.js";

export class CompaniesService {
  constructor(private readonly repo = new CompaniesRepository()) {}

  async getCompany(id: string) {
    const company = await this.repo.findById(id);
    if (!company) {
      throw new NotFoundError("Company not found");
    }
    return company;
  }

  async listCompanies(userId: string, role: Role) {
    if (role === Role.ADMIN) {
      return this.repo.listAll();
    }
    return this.repo.findByCreator(userId);
  }

  async createCompany(userId: string, input: CompanyInput) {
    return this.repo.create({
      name: input.name,
      description: input.description,
      website: input.website,
      logoUrl: input.logoUrl,
      createdById: userId,
    });
  }

  async updateCompany(userId: string, role: Role, companyId: string, input: CompanyInput) {
    const company = await this.repo.findById(companyId);
    if (!company) {
      throw new NotFoundError("Company not found");
    }

    if (role !== Role.ADMIN && company.createdById !== userId) {
      throw new ForbiddenError("Not authorized to update this company");
    }

    return this.repo.update(companyId, {
      name: input.name,
      description: input.description,
      website: input.website,
      logoUrl: input.logoUrl,
    });
  }
}

export const companiesService = new CompaniesService();
