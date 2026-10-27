import { z } from "zod";

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  mobile: z.string().trim().regex(/^[+\d][\d\s-]{7,18}$/),
  email: z.string().trim().email().optional().or(z.literal("")),
  location: z.string().trim().min(2).max(120),
  service: z.string().trim().min(2).max(120),
  projectType: z.string().trim().min(2).max(80),
  budget: z.string().trim().max(80).optional(),
  constructionArea: z.string().trim().max(80).optional(),
  expectedStart: z.string().optional(),
  message: z.string().trim().max(2000).optional(),
  consent: z.literal(true),
  website: z.string().max(0).optional(),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

