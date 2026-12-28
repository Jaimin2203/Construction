import { z } from "zod";
import { projectTypes } from "./project-types";

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(100),
  mobile: z.string().trim().max(25).refine(value => /^(?:\+91|91|0)?[6-9]\d{9}$/.test(value.replace(/[\s()-]/g, "")), "Enter a valid Indian mobile number."),
  email: z.string().trim().max(254).email("Enter a valid email address."),
  location: z.string().trim().min(2, "Enter your project location.").max(120),
  projectType: z.enum(projectTypes, { error: "Select a project type." }),
  budget: z.string().trim().max(80).optional(),
  constructionArea: z.string().trim().max(80).optional(),
  message: z.string().trim().max(2000).optional(),
  consent: z.literal(true, { error: "Please agree to be contacted about your enquiry." }),
  website: z.string().max(200).optional(),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
