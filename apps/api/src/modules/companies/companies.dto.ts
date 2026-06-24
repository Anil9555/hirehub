import { z } from "zod";

export const companyDto = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  website: z.string().url().optional(),
  logoUrl: z.string().url().optional(),
});

export type CompanyInput = z.infer<typeof companyDto>;
