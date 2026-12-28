import { serviceByProjectType } from "./project-types";
import type { InquiryInput } from "./validation";

export const enquirySubject = "New Rahul Construction enquiry";

export function formatEnquiry(input: InquiryInput) {
  return [
    "Name: " + input.fullName,
    "Email: " + input.email,
    "Phone: " + input.mobile,
    "Project type: " + input.projectType,
    "Service: " + serviceByProjectType[input.projectType],
    "Location: " + input.location,
    "Budget: " + (input.budget || "Undecided"),
    "Area: " + (input.constructionArea || "Unspecified"),
    "",
    input.message || "No additional message.",
  ].join("\r\n");
}
